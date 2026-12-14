// Creates demo accounts and sample complaints, so the site can be tried out right away.
//
// Usage (from the backend folder):
//   1. Set SEED_PASSWORD in backend/.env (the password for every demo account)
//   2. npm run seed
//
// To seed the live database, temporarily point MONGO_URI at it.
// Safe to run more than once: existing accounts and sample complaints are left untouched.

import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import User from "../models/User.js";
import Complaint from "../models/Complaint.js";

const { MONGO_URI, SEED_PASSWORD } = process.env;

if (!MONGO_URI || !SEED_PASSWORD) {
  console.error("❌ Set MONGO_URI and SEED_PASSWORD in backend/.env first.");
  process.exit(1);
}

const DEMO_CITIZEN = { name: "Demo Citizen", email: "citizen@cgrs.in", role: "citizen" };

const AUTHORITIES = ["Roads", "Water", "Electricity", "Sanitation", "General"].map((department) => ({
  name: `${department} Department`,
  email: `${department.toLowerCase()}@cgrs.in`,
  role: "authority",
  department,
}));

// Photos point at sample images in backend/uploads (served by the backend at /uploads)
const SAMPLE_COMPLAINTS = [
  {
    title: "Large pothole on main road",
    description: "A deep pothole near the market crossing is causing two-wheelers to skid, especially at night.",
    locationText: "Sector 17, Chandigarh",
    department: "Roads",
    status: "In Progress",
    photos: ["uploads/pothole.jpg"],
    comment: "Repair team has been assigned. Work will start this week.",
  },
  {
    title: "Garbage not collected for a week",
    description: "The community bin has been overflowing for several days and is attracting stray animals.",
    locationText: "Sector 22, Chandigarh",
    department: "Sanitation",
    status: "Submitted",
    photos: ["uploads/garbage.jpg"],
  },
  {
    title: "Illegal encroachment on footpath",
    description: "Shops have extended onto the footpath, forcing pedestrians to walk on the road.",
    locationText: "Sector 35, Chandigarh",
    department: "General",
    status: "On Hold",
    photos: ["uploads/illegalEncroach.jpg"],
    comment: "Forwarded to the enforcement wing for inspection.",
  },
  {
    title: "Broken tiles on pedestrian walkway",
    description: "Loose and broken tiles along the walkway are a tripping hazard for elderly residents.",
    locationText: "Sector 8, Chandigarh",
    department: "Roads",
    status: "Resolved",
    photos: ["uploads/tiles.jpg"],
    comment: "Tiles have been replaced. Please reopen if the issue persists.",
  },
  {
    title: "Street lights not working",
    description: "Four consecutive street lights on the inner road have been off for two weeks.",
    locationText: "Sector 15, Chandigarh",
    department: "Electricity",
    status: "Submitted",
    photos: [],
  },
  {
    title: "Low water pressure in the mornings",
    description: "Water pressure drops sharply between 6 and 9 AM, so upper floors get almost no supply.",
    locationText: "Sector 44, Chandigarh",
    department: "Water",
    status: "Reopened",
    photos: [],
    comment: "Valve was adjusted at the pumping station.",
  },
];

const findOrCreateUser = async (user, passwordHash) => {
  const existing = await User.findOne({ email: user.email });
  if (existing) {
    console.log(`• ${user.email} already exists, skipped`);
    return existing;
  }
  const created = await User.create({ ...user, passwordHash });
  console.log(`✔ Created ${user.role}: ${user.email}`);
  return created;
};

await mongoose.connect(MONGO_URI);

const passwordHash = await bcrypt.hash(SEED_PASSWORD, 10);
const citizen = await findOrCreateUser(DEMO_CITIZEN, passwordHash);
const authorities = {};
for (const authority of AUTHORITIES) {
  authorities[authority.department] = await findOrCreateUser(authority, passwordHash);
}

if (await Complaint.exists({ authorId: citizen._id })) {
  console.log("• Sample complaints already exist, skipped");
} else {
  for (const { comment, ...complaint } of SAMPLE_COMPLAINTS) {
    await Complaint.create({
      ...complaint,
      authorId: citizen._id,
      upvotes: 1,
      upvoters: [citizen._id],
      resolvedAt: complaint.status === "Resolved" ? new Date() : undefined,
      authorityComments: comment
        ? [{ by: authorities[complaint.department]._id, comment }]
        : [],
    });
  }
  console.log(`✔ Created ${SAMPLE_COMPLAINTS.length} sample complaints`);
}

await mongoose.disconnect();
console.log("Done.");

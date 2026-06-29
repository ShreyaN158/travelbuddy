const express = require("express");
const router = express.Router();
const Request = require("../models/Request");

// Send request
router.post("/send", async (req, res) => {
  try {
    const request = await Request.create(req.body);
    res.status(201).json(request);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get requests for a user
router.get("/:userId", async (req, res) => {
  try {
    const requests = await Request.find({
      toUser: req.params.userId,
    })
      .populate("fromUser", "name email")
      .populate("toUser", "name email")
      .populate("tripId", "destination");

    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Accept request
router.put("/accept/:id", async (req, res) => {
  try {
    const updated = await Request.findByIdAndUpdate(
      req.params.id,
      { status: "accepted" },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Reject request
router.put("/reject/:id", async (req, res) => {
  try {
    const updated = await Request.findByIdAndUpdate(
      req.params.id,
      { status: "rejected" },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ FIXED COMPANIONS ENDPOINT: Works flawlessly for both requester and approver
router.get("/companions/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    
    // 1. Find all accepted entries where the user is either the sender OR receiver
    const acceptedRequests = await Request.find({
      $or: [{ fromUser: userId }, { toUser: userId }],
      status: "accepted"
    }).populate("fromUser toUser", "name email");

    // 2. Safely extract the profile of the OTHER person
    const companions = acceptedRequests.map(reqs => {
      if (!reqs.fromUser || !reqs.toUser) return null;
      
      // Convert ObjectIDs to clear string paths for precise matching
      const fromId = reqs.fromUser._id.toString();
      const toId = reqs.toUser._id.toString();
      
      if (fromId === userId) {
        return reqs.toUser; // If I am the sender, show me the trip owner
      } else if (toId === userId) {
        return reqs.fromUser; // If I am the trip owner, show me the sender
      }
      return null;
    }).filter(user => user !== null); // Drop any missing user references

    // 3. Prevent duplicate user references in the sidebar map
    const uniqueCompanions = Array.from(
      new Map(companions.map(item => [item._id.toString(), item])).values()
    );

    res.json(uniqueCompanions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;


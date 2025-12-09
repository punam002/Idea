export const mockIdeas = [
  {
    _id: "1",
    title: "AI-Powered Study Assistant",
    description: "An intelligent assistant that helps students learn better using personalized AI recommendations and adaptive learning paths.",
    user: { _id: "user1", name: "John Doe" },
    likes: 15,
    likedBy: [],
    comments: [
      { _id: "c1", text: "Great idea!", user: { name: "Alice" }, userName: "Alice", createdAt: new Date() }
    ],
    createdAt: new Date()
  },
  {
    _id: "2",
    title: "Smart Campus Navigation",
    description: "AR-based navigation system for campus buildings with real-time location tracking and event notifications.",
    user: { _id: "user2", name: "Jane Smith" },
    likes: 23,
    likedBy: [],
    comments: [],
    createdAt: new Date()
  },
  {
    _id: "3",
    title: "Collaborative Note Sharing Platform",
    description: "A platform where students can share, collaborate, and improve their study notes together.",
    user: { _id: "user3", name: "Mike Johnson" },
    likes: 18,
    likedBy: [],
    comments: [],
    createdAt: new Date()
  },
  {
    _id: "4",
    title: "Campus Event Management System",
    description: "Centralized platform for managing and discovering campus events, workshops, and activities.",
    user: { _id: "user4", name: "Sarah Williams" },
    likes: 12,
    likedBy: [],
    comments: [],
    createdAt: new Date()
  },
  {
    _id: "5",
    title: "Green Campus Initiative Tracker",
    description: "Track and promote eco-friendly activities on campus with gamification and rewards.",
    user: { _id: "user5", name: "David Brown" },
    likes: 20,
    likedBy: [],
    comments: [],
    createdAt: new Date()
  }
];

export const mockUser = {
  id: "demo-user",
  name: "Demo User",
  email: "demo@test.com"
};

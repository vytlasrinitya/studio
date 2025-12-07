export const forumThreads = [
  {
    id: '1',
    title: 'Best irrigation techniques for corn fields?',
    author: 'John Farmer',
    avatar: 'https://picsum.photos/seed/avatar1/40/40',
    timestamp: '2 hours ago',
    replies: 5,
    content:
      'I\'m looking for advice on the most water-efficient irrigation methods for a large corn plantation. Has anyone had success with drip irrigation vs. sprinklers in terms of yield and water usage?',
  },
  {
    id: '2',
    title: 'Natural pest control for aphids on tomatoes',
    author: 'Jane Gardner',
    avatar: 'https://picsum.photos/seed/avatar2/40/40',
    timestamp: '1 day ago',
    replies: 12,
    content:
      'My tomato plants are infested with aphids. I want to avoid chemical pesticides. What are some effective organic or natural remedies? I\'ve heard about ladybugs and neem oil, but would love to hear personal experiences.',
  },
  {
    id: '3',
    title: 'Improving soil health for next season',
    author: 'Sam Agronomist',
    avatar: 'https://picsum.photos/seed/agronomist1/40/40',
    timestamp: '3 days ago',
    replies: 8,
    content:
      'Now that harvest is over, what are the best practices for preparing the soil for the next planting season? I\'m considering cover crops like clover and rye. What are the pros and cons?',
  },
];

export const forumReplies = {
  '1': [
    { author: 'ExpertGreenThumb', avatar: 'https://picsum.photos/seed/agronomist2/40/40', timestamp: '1 hour ago', content: 'Drip irrigation is generally more efficient as it delivers water directly to the root zone, minimizing evaporation. However, initial setup cost can be higher. For large fields, a well-designed sprinkler system can still be very effective.' },
    { author: 'CornKing', avatar: 'https://picsum.photos/seed/avatar3/40/40', timestamp: '45 minutes ago', content: 'I switched to drip two years ago and my water bill dropped by 30%. Yields stayed consistent, maybe even slightly better in the drier parts of the field.' },
  ],
  '2': [
    { author: 'OrganicMama', avatar: 'https://picsum.photos/seed/avatar4/40/40', timestamp: '22 hours ago', content: 'Definitely release ladybugs! They are voracious aphid eaters. You can order them online. Also, a simple soap spray (a few drops of dish soap in water) can be very effective for immediate control.' },
  ],
  '3': [],
};

export const agronomists = [
    { id: '1', name: 'Dr. Evelyn Reed', specialty: 'Soil Science', online: true, avatar: 'https://picsum.photos/seed/agronomist1/40/40' },
    { id: '2', name: 'Ben Carter', specialty: 'Pest Management', online: false, avatar: 'https://picsum.photos/seed/agronomist2/40/40' },
    { id: '3', name: 'Dr. Sofia Hernandez', specialty: 'Horticulture', online: true, avatar: 'https://picsum.photos/seed/agronomist3/40/40' },
];

export const chatMessages = {
    '1': [
        { from: 'me', text: 'Hi Dr. Reed, I have a question about my soil pH.', timestamp: '10:30 AM' },
        { from: 'Dr. Evelyn Reed', text: 'Hello! I can certainly help with that. What is your current reading?', timestamp: '10:31 AM' },
    ],
    '2': [
        { from: 'me', text: 'Hi Ben, I need help identifying a pest on my apple trees.', timestamp: 'Yesterday' },
    ],
    '3': [],
};

export const seasonalTips = [
    { id: '1', title: 'Spring Planting Preparation', crop: 'General', location: 'Temperate Climate', content: 'As the last frost date approaches, begin preparing your soil beds. Amend with compost and other organic matter to ensure a nutrient-rich start for your seeds.' },
    { id: '2', title: 'Summer Watering Wisdom', crop: 'Vegetables', location: 'All', content: 'Water your vegetable gardens early in the morning to minimize evaporation and prevent fungal diseases. Ensure deep watering to encourage strong root growth.' },
    { id: '3', title: 'Autumn Harvest & Storage', crop: 'Root Vegetables', location: 'All', content: 'Harvest root vegetables like carrots and potatoes before the ground freezes. Store them in a cool, dark, and humid place to prolong their freshness through the winter.' },
    { id: '4', title: 'Winter Cover Cropping', crop: 'General', location: 'Varies', content: 'Plant winter cover crops like winter rye or hairy vetch to protect your soil from erosion, suppress weeds, and add organic matter for the spring.' },
];

export const knowledgeArticles = [
    { id: '1', title: 'The Complete Guide to Composting', category: 'Soil Health', author: 'AgriAssist Team', image: 'https://picsum.photos/seed/soil1/400/250', summary: 'Learn how to turn your farm and kitchen waste into "black gold" for your soil.' },
    { id: '2', title: 'Integrated Pest Management (IPM) Strategies', category: 'Pest Management', author: 'Dr. Ben Carter', image: 'https://picsum.photos/seed/pest1/400/250', summary: 'Discover how to manage pests effectively while minimizing environmental impact.' },
    { id: '3', title: 'Understanding Drip Irrigation Systems', category: 'Modern Techniques', author: 'AgriAssist Team', image: 'https://picsum.photos/seed/irrigation1/400/250', summary: 'A deep dive into the benefits, components, and design of drip irrigation.' },
    { id: '4', title: 'The Role of Mycorrhizal Fungi in Plant Growth', category: 'Soil Health', author: 'Dr. Evelyn Reed', image: 'https://picsum.photos/seed/fungi1/400/250', summary: 'Explore the symbiotic relationship between fungi and plant roots.' },
];

export const articleContent = {
    '1': 'Composting is a natural process of decomposition that turns organic materials into a rich soil amendment. This guide will walk you through the science of composting, different methods like hot and cold composting, and how to build and maintain your own compost pile. We will cover the ideal carbon-to-nitrogen ratio, what materials to include and avoid, and how to tell when your compost is ready to use. By the end, you\'ll be able to create nutrient-rich compost to boost your soil\'s health and fertility.',
    '2': 'Integrated Pest Management (IPM) is an ecosystem-based strategy that focuses on long-term prevention of pests or their damage through a combination of techniques such as biological control, habitat manipulation, modification of cultural practices, and use of resistant varieties. Pesticides are used only after monitoring indicates they are needed according to established guidelines, and treatments are made with the goal of removing only the target organism. This article provides practical steps for implementing an IPM program on your farm.',
    '3': 'This article covers everything you need to know about drip irrigation...',
    '4': 'Mycorrhizal fungi form a symbiotic relationship with over 90% of plant species...',
};

export const notificationSettings = [
    { id: 'weather', label: 'Severe Weather Alerts', description: 'Tornado warnings, frost alerts, etc.', subscribed: true },
    { id: 'disease', label: 'Regional Disease Outbreaks', description: 'Alerts for common crop diseases in your area.', subscribed: true },
    { id: 'pests', label: 'Pest Infestation Reports', description: 'Early warnings for pest sightings near you.', subscribed: false },
    { id: 'market', label: 'Market Price Updates', description: 'Daily updates on crop market prices.', subscribed: false },
    { id: 'tips', label: 'New Seasonal Tips', description: 'Notifications when new relevant tips are published.', subscribed: true },
];

export const mockNFTData = [
  {
    id: 1,
    name: "Base Ape #1234",
    collection: "Base Ape Yacht Club",
    tokenId: "1234",
    image: "https://images.unsplash.com/photo-1614853316476-de00d14cb1fc?w=400&h=400&fit=crop",
    verified: true,
    verificationScore: 95,
    price: "2.5",
    contractAddress: "0x742d35Cc6634C0532925a3b8D8fa4E9C44FD5cC5"
  },
  {
    id: 2,
    name: "Crypto Punk Base #567",
    collection: "Base Punks",
    tokenId: "567",
    image: "https://images.unsplash.com/photo-1620121692029-d088224ddc74?w=400&h=400&fit=crop",
    verified: true,
    verificationScore: 88,
    price: "1.2",
    contractAddress: "0x123d35Cc6634C0532925a3b8D8fa4E9C44FD5cD6"
  },
  {
    id: 3,
    name: "Base Cat #890",
    collection: "Base Cats",
    tokenId: "890",
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=400&fit=crop",
    verified: true,
    verificationScore: 92,
    price: "0.8",
    contractAddress: "0x456d35Cc6634C0532925a3b8D8fa4E9C44FD5cE7"
  },
  {
    id: 4,
    name: "Base Dragon #345",
    collection: "Base Dragons",
    tokenId: "345",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop",
    verified: false,
    verificationScore: 45,
    price: "0.3",
    contractAddress: "0x789d35Cc6634C0532925a3b8D8fa4E9C44FD5cF8"
  },
  {
    id: 5,
    name: "Base Bird #678",
    collection: "Base Birds",
    tokenId: "678",
    image: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=400&h=400&fit=crop",
    verified: true,
    verificationScore: 87,
    price: "1.5",
    contractAddress: "0x101d35Cc6634C0532925a3b8D8fa4E9C44FD5cG9"
  }
];

export const mockAlertData = [
  {
    id: 1,
    walletId: "wallet_1",
    type: "price_increase",
    condition: "Price increase > 10%",
    collection: "Base Ape Yacht Club",
    threshold: 10,
    active: true,
    triggered: false,
    createdAt: new Date('2024-01-15T10:00:00Z'),
    lastTriggered: null
  },
  {
    id: 2,
    walletId: "wallet_1", 
    type: "new_listing",
    condition: "New NFT listed",
    collection: "Base Punks",
    threshold: null,
    active: true,
    triggered: true,
    createdAt: new Date('2024-01-14T15:30:00Z'),
    lastTriggered: new Date('2024-01-16T09:15:00Z')
  }
];

export const mockUserData = {
  id: "user_1",
  email: "user@example.com",
  subscriptionTier: "pro",
  createdAt: new Date('2024-01-10T08:00:00Z'),
  preferences: {
    emailNotifications: true,
    browserNotifications: true,
    telegramAlerts: false
  }
};
// Static sample information used to reproduce the reference dashboard.
export const navigationGroups = [
  {
    title: 'OVERVIEW',
    items: [{ label: 'Dashboard', icon: 'layout', active: true }]
  },
  {
    title: 'LEADS',
    items: [{ label: 'Partnerships', icon: 'network' }]
  },
  {
    title: 'COMMERCE',
    items: [
      { label: 'Shop Orders', icon: 'cart' },
      { label: 'Finance', icon: 'wallet' }
    ]
  },
  {
    title: 'PEOPLE',
    items: [{ label: 'Talent Profiles', icon: 'users' }]
  },
  {
    title: 'ENGAGEMENT',
    items: [
      { label: 'Challenges', icon: 'trophy' },
      { label: 'Events', icon: 'calendar' },
      { label: 'Hub', icon: 'message' },
      { label: 'Academy', icon: 'book' }
    ]
  }
];

export const attentionItems = [
  {
    title: 'Payouts to settle',
    description: 'Creator earnings ready to release',
    count: 0,
    icon: 'coins'
  },
  {
    title: 'Shop orders to fulfil',
    description: 'Paid orders still in the warehouse',
    count: 0,
    icon: 'truck'
  },
  {
    title: 'Creator profiles',
    description: 'New profiles waiting on a decision',
    count: 0,
    icon: 'user-check'
  }
];

export const statistics = [
  { title: 'APPROVED CREATORS', value: '0', icon: 'user-check', tone: 'mint' },
  { title: 'PENDING APPROVALS', value: '0', icon: 'chart', tone: 'yellow' },
  { title: 'TOTAL SHOP ORDERS', value: '0', icon: 'shopping-bag', tone: 'blue' },
  { title: 'TOTAL PAYOUTS', value: 'KSh 0', icon: 'wallet', tone: 'purple' }
];

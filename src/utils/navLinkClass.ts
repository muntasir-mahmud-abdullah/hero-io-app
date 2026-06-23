export const getNavLinkClass = ({ isActive }: { isActive: boolean }): string =>
  `text-gray-600 hover:text-primary px-3 py-2 rounded-md font-medium transition-colors ${isActive ? 'text-primary border-b-2 border-primary' : ''}`;

import AppCard from './AppCard';

interface App {
  id: number;
  title: string;
  image: string;
  downloads: number;
  ratingAvg: number;
  companyName: string;
}

interface AppGridProps {
  apps: App[];
}

const AppGrid = ({ apps }: AppGridProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {apps.map((app) => (
        <AppCard key={app.id} app={app} />
      ))}
    </div>
  );
};

export default AppGrid;

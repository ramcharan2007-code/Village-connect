import { ISSUE_CATEGORIES } from '@/lib/constants';

interface CategoryBadgeProps {
  category: string;
}

export const CategoryBadge = ({ category }: CategoryBadgeProps) => {
  const categoryInfo = ISSUE_CATEGORIES.find(c => c.value === category);

  const categoryColors: Record<string, string> = {
    streetlight: 'bg-category-streetlight/15 text-category-streetlight',
    road: 'bg-category-road/15 text-category-road',
    water: 'bg-category-water/15 text-category-water',
    garbage: 'bg-category-garbage/15 text-category-garbage',
    drainage: 'bg-category-drainage/15 text-category-drainage',
    other: 'bg-category-other/15 text-category-other',
  };

  return (
    <span className={`category-badge ${categoryColors[category] || 'bg-muted text-muted-foreground'}`}>
      <span>{categoryInfo?.icon}</span>
      <span>{categoryInfo?.label || category}</span>
    </span>
  );
};

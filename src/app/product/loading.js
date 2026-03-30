import SkeletonCard from "@/components/ui/skeletonCard/SkeletonCard";
export default function loading() {
  return (
    <div className="grid grid-cols-4 gap-4 p-4">
      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}

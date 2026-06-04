import { useState } from "react";
import { useApplications } from "../hooks/useApplications";
import type { StatusFilter } from "../types/application.types";
import type { SortApplications } from "../types/application.types";

export default function ApplicationsPage() {
  const { data, isLoading, error } = useApplications();
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [sortOrder, setSortOrder] = useState<SortApplications>("newest");

  const filterApplications = data?.filter(
  (app) =>
    statusFilter === "all" ||
    app.status === statusFilter
);

  const sortedApplications = [...(filterApplications ?? [])].sort((a, b) => {
    const dateA = new Date(a.applicationDate).getTime();
    const dateB = new Date(b.applicationDate).getTime();
    if (sortOrder === "newest") {
      return dateB - dateA;
    }
    return dateA - dateB;
  });

  if (isLoading) return <p>Loading...</p>;

  if (error) return <p>Error...</p>;

  console.log("data:", data);
  console.log("er:", error);
  console.log("loading:", isLoading);

  return (
    <div>
      <select
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
      >
        <option value="all">all</option>
        <option value="wished">wished</option>
        <option value="applied">applied</option>
        <option value="interview">interview</option>
        <option value="offer">offer</option>
        <option value="rejected">rejected</option>
        <option value="accepted">accepted</option>
      </select>
      <select
        value={sortOrder}
        onChange={(e) => setSortOrder(e.target.value as SortApplications)}
      >
        <option value="newest">newest</option>
        <option value="oldest">oldest</option>
      </select>
      {sortedApplications?.map((app) => (
        <div key={app.id}>
          <h3>{app.companyName}</h3>
          <p>{app.position}</p>
          <p>{app.status}</p>
        </div>
      ))}
    </div>
  );
}

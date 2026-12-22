import { useEffect, useRef, useState } from "react";

export default function InfiniteScroll() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const bottom = useRef(null); // empty div below the list

  // Page changed: load new posts and add them to the old ones
  useEffect(() => {
    fetch(`/api/posts?page=${page}`)
      .then((res) => res.json())
      .then((data) => {
        setPosts((old) => [...old, ...data.items]);
        setHasMore(data.hasMore);
      });
  }, [page]);

  // The bottom div is visible: go to the next page
  useEffect(() => {
    if (!posts.length || !hasMore) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        observer.disconnect(); // load only one page at a time
        setPage((p) => p + 1);
      }
    });
    observer.observe(bottom.current);
    return () => observer.disconnect();
  }, [posts, hasMore]);

  return (
    <div className="scroll">
      {posts.map((post) => (
        <div key={post} className="row">{post}</div>
      ))}
      <div ref={bottom}>{hasMore ? "Loading..." : "No more posts"}</div>
    </div>
  );
}

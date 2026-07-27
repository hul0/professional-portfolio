'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

interface UseInfiniteScrollOptions {
  initialItems: number;
  itemsPerLoad: number;
  threshold?: number;
  rootMargin?: string;
}

export const useInfiniteScroll = <T>(
  items: T[],
  options: UseInfiniteScrollOptions
) => {
  const {
    initialItems,
    itemsPerLoad,
    threshold = 0.1,
    rootMargin = '100px'
  } = options;

  const [displayedCount, setDisplayedCount] = useState(initialItems);
  const [isLoading, setIsLoading] = useState(false);
  const observer = useRef<IntersectionObserver | null>(null);

  const displayedItems = items.slice(0, displayedCount);
  const hasMore = displayedItems.length < items.length;

  const loadMore = useCallback(() => {
    if (isLoading || !hasMore) return;

    setIsLoading(true);
    
    setTimeout(() => {
      setDisplayedCount((prev) => Math.min(prev + itemsPerLoad, items.length));
      setIsLoading(false);
    }, 50);
  }, [items.length, itemsPerLoad, isLoading, hasMore]);

  const lastElementRef = useCallback((node: HTMLDivElement | null) => {
    if (isLoading) return;
    if (observer.current) observer.current.disconnect();
    
    observer.current = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && hasMore && !isLoading) {
          loadMore();
        }
      },
      { threshold, rootMargin }
    );
    
    if (node) observer.current.observe(node);
  }, [isLoading, hasMore, loadMore, threshold, rootMargin]);

  useEffect(() => {
    return () => {
      if (observer.current) {
        observer.current.disconnect();
      }
    };
  }, []);

  return {
    displayedItems,
    hasMore,
    isLoading,
    lastElementRef
  };
};

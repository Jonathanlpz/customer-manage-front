export const LoadingSkeleton = () => {
  return (
    <div className="loading-skeleton" aria-hidden="true">
      <div className="loading-skeleton__header" />
      <div className="loading-skeleton__rows">
        {Array.from({ length: 6 }).map((_, index) => (
          <div className="loading-skeleton__row" key={index} />
        ))}
      </div>
    </div>
  )
}

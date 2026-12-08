type Props = {
  children: React.ReactNode
}

const TimelineContainer = ({ children }: Props) => (
  <ol className="relative border-s border-gray-300 dark:border-gray-700">
    {children}
  </ol>
)

export { TimelineContainer }

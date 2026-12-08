type Props = {
  children: React.ReactNode
}
const Underline = ({ children }: Props) => (
  <span className="underline decoration-indigo-500">{children}</span>
)

export { Underline }

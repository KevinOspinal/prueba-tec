export default function Separator({ color = "#ffffff", height = 80 }) {
  return (
    <div className="separator">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        style={{ height: `${height}px`, width: "100%" }}
      >
        <path fill={color} d="M0,64L1440,0L1440,120L0,120Z"></path>
      </svg>
    </div>
  )
}

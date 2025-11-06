import './FloorPlan.css';

const scale = 10;

const rooms = [
  {
    id: 'left-top',
    label: 'Room A\n12 ft × 11 ft',
    x: 0,
    y: 0,
    width: 11 * scale,
    height: 12 * scale
  },
  {
    id: 'left-bottom',
    label: 'Room B\n12 ft × 11 ft',
    x: 0,
    y: 12 * scale,
    width: 11 * scale,
    height: 12 * scale
  },
  {
    id: 'right-top',
    label: 'Room C\n12 ft × 11 ft',
    x: (11 + 12) * scale,
    y: 0,
    width: 11 * scale,
    height: 12 * scale
  },
  {
    id: 'right-bottom',
    label: 'Room D\n12 ft × 11 ft',
    x: (11 + 12) * scale,
    y: 12 * scale,
    width: 11 * scale,
    height: 12 * scale
  }
];

const hall = {
  x: 11 * scale,
  y: 0,
  width: 12 * scale,
  height: 24 * scale,
  label: 'Central Hall\n24 ft × 12 ft'
};

const stairs = {
  x: hall.x + hall.width - 6 * scale,
  y: hall.y + hall.height - 6 * scale,
  width: 6 * scale,
  height: 6 * scale,
  label: 'Staircase'
};

const svgWidth = (11 + 12 + 11) * scale;
const svgHeight = 24 * scale;

export default function FloorPlan() {
  return (
    <div className="plan-wrapper" aria-label="Ground floor layout diagram">
      <svg
        className="floor-plan"
        viewBox={`0 0 ${svgWidth + 120} ${svgHeight + 120}`}
        role="img"
      >
        <title>Ground floor layout with central hall and four rooms</title>
        <desc>
          The plan shows a 24 by 12 foot hall at the center, rooms on both sides measuring 12 by 11 feet, and a staircase at one corner of the hall.
        </desc>

        <g transform="translate(60 60)">
          <rect
            x="0"
            y="0"
            width={svgWidth}
            height={svgHeight}
            className="exterior"
            rx="12"
            ry="12"
          />

          {rooms.map((room) => (
            <g key={room.id}>
              <rect
                x={room.x}
                y={room.y}
                width={room.width}
                height={room.height}
                className="room"
              />
              <text
                x={room.x + room.width / 2}
                y={room.y + room.height / 2 - 10}
                className="label"
              >
                {room.label.split('\n').map((line, idx) => (
                  <tspan key={line} x={room.x + room.width / 2} dy={idx === 0 ? 0 : 16}>
                    {line}
                  </tspan>
                ))}
              </text>
            </g>
          ))}

          <rect
            x={hall.x}
            y={hall.y}
            width={hall.width}
            height={hall.height}
            className="hall"
          />
          <text
            x={hall.x + hall.width / 2}
            y={hall.y + hall.height / 2 - 10}
            className="label hall-label"
          >
            {hall.label.split('\n').map((line, idx) => (
              <tspan key={line} x={hall.x + hall.width / 2} dy={idx === 0 ? 0 : 16}>
                {line}
              </tspan>
            ))}
          </text>

          <rect
            x={stairs.x}
            y={stairs.y}
            width={stairs.width}
            height={stairs.height}
            className="stairs"
          />
          {[...Array(5)].map((_, idx) => {
            const stepHeight = stairs.height / 5;
            return (
              <line
                key={idx}
                x1={stairs.x}
                x2={stairs.x + stairs.width}
                y1={stairs.y + stepHeight * (idx + 1)}
                y2={stairs.y + stepHeight * (idx + 1)}
                className="stairs-step"
              />
            );
          })}
          <text
            x={stairs.x + stairs.width / 2}
            y={stairs.y + stairs.height / 2}
            className="label stairs-label"
          >
            {stairs.label}
          </text>

          <g className="dimension-group">
            <line
              x1={hall.x}
              y1={-20}
              x2={hall.x + hall.width}
              y2={-20}
              className="dimension-line"
            />
            <line x1={hall.x} y1={-26} x2={hall.x} y2={-14} className="dimension-tick" />
            <line
              x1={hall.x + hall.width}
              y1={-26}
              x2={hall.x + hall.width}
              y2={-14}
              className="dimension-tick"
            />
            <text
              x={hall.x + hall.width / 2}
              y={-30}
              className="dimension-label"
            >
              12 ft width
            </text>
          </g>

          <g className="dimension-group">
            <line
              x1={svgWidth + 20}
              y1={0}
              x2={svgWidth + 20}
              y2={svgHeight}
              className="dimension-line"
            />
            <line x1={svgWidth + 14} y1={0} x2={svgWidth + 26} y2={0} className="dimension-tick" />
            <line
              x1={svgWidth + 14}
              y1={svgHeight}
              x2={svgWidth + 26}
              y2={svgHeight}
              className="dimension-tick"
            />
            <text
              x={svgWidth + 30}
              y={svgHeight / 2}
              className="dimension-label vertical"
            >
              24 ft length
            </text>
          </g>

          <g className="dimension-group">
            <line
              x1={0}
              y1={svgHeight + 20}
              x2={svgWidth}
              y2={svgHeight + 20}
              className="dimension-line"
            />
            <line x1={0} y1={svgHeight + 14} x2={0} y2={svgHeight + 26} className="dimension-tick" />
            <line
              x1={svgWidth}
              y1={svgHeight + 14}
              x2={svgWidth}
              y2={svgHeight + 26}
              className="dimension-tick"
            />
            <text
              x={svgWidth / 2}
              y={svgHeight + 40}
              className="dimension-label"
            >
              Overall width 34 ft
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
}

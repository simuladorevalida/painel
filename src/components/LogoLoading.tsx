import React, { useEffect, useState } from "react"

const LogoLoading: React.FC = () => {
  const [isActive, setIsActive] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsActive(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div
      className="logo-loading"
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "transparent",
        flexDirection: "column",
      }}
    >
      <style>{`
        /***************************************************
         * LogoLoading SVG Animation (isolated scope)
         ***************************************************/

        .logo-loading svg {
          opacity: 0;
          transform: scale(0.9);
          transition: opacity 0.6s ease, transform 1s cubic-bezier(0.25, 0.8, 0.25, 1);
        }

        .logo-loading svg.active {
          opacity: 1;
          transform: scale(1);
        }

        .logo-loading svg .svg-elem-1,
        .logo-loading svg .svg-elem-2,
        .logo-loading svg .svg-elem-3,
        .logo-loading svg .svg-elem-4 {
          fill: transparent;
          transition: fill 1.2s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        .logo-loading svg.active .svg-elem-1 {
          fill: rgb(187, 244, 81);
          transition-delay: 0.1s;
        }

        .logo-loading svg.active .svg-elem-2 {
          fill: rgb(187, 244, 81);
          transition-delay: 0.5s;
        }

        .logo-loading svg.active .svg-elem-3 {
          fill: rgb(187, 244, 81);
          transition-delay: 0.9s;
        }

        .logo-loading svg.active .svg-elem-4 {
          fill: rgb(187, 244, 81);
          transition-delay: 1.3s;
        }
      `}</style>

      <svg
        width="32"
        height="32"
        viewBox="0 0 556 548"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={isActive ? "active" : ""}
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M278 0L358.551 0.47079C424.436 0.856839 440.537 1.19581 446.961 2.35395C451.283 3.12605 459.466 5.24461 465.134 7.06186C470.802 8.87911 478.543 11.8357 482.325 13.6529C486.107 15.4702 492.522 19.067 496.569 21.6564C500.616 24.2457 509.241 31.4488 515.724 37.6632C522.208 43.8777 529.497 51.9282 531.933 55.5533C534.369 59.1784 538.338 65.7412 540.774 70.1478C543.21 74.5544 546.521 81.748 548.141 86.1546C549.762 90.5612 551.972 98.1786 553.053 103.103C554.91 111.54 555.047 116.69 556 274L541.756 260.347C533.917 252.833 510.272 229.746 489.201 209.031C468.13 188.316 444.702 165.229 437.138 157.715C429.574 150.201 414.318 135.164 403.247 124.289C392.176 113.413 361.665 83.3299 335.466 57.4364C309.268 31.543 285.613 8.03168 278 0Z"
          className="svg-elem-1"
        />
        <path
          d="M278 274H141C65.337 274 4 212.663 4 137C4 61.337 65.337 0 141 0H278V274Z"
          className="svg-elem-2"
        />
        <path
          d="M278 274H415C490.663 274 552 335.337 552 411C552 486.663 490.663 548 415 548H278V274Z"
          className="svg-elem-3"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M278 548L197.449 547.529C131.564 547.143 115.463 546.804 109.039 545.646C104.717 544.874 96.5338 542.755 90.8657 540.938C85.1977 539.121 77.4569 536.164 73.6749 534.347C69.8929 532.53 63.4783 528.933 59.4311 526.344C55.3839 523.754 46.759 516.551 40.2756 510.337C33.7922 504.122 26.5033 496.072 24.0671 492.447C21.631 488.822 17.6623 482.259 15.2261 477.852C12.7899 473.446 9.47949 466.252 7.85864 461.845C6.23779 457.439 4.02756 449.821 2.94699 444.897C1.09039 436.46 0.95285 431.31 0 274L14.2438 287.653C22.0828 295.167 45.7276 318.254 66.7986 338.969C87.8696 359.684 111.298 382.771 118.862 390.285C126.426 397.799 141.682 412.836 152.753 423.711C163.824 434.587 194.335 464.67 220.534 490.564C246.732 516.457 270.387 539.968 278 548Z"
          className="svg-elem-4"
        />
      </svg>
    </div>
  )
}

export default LogoLoading

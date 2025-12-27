const CollapseIcon = ({isHovered, isCollapsed}) => {
  return (
    <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="#888"
            className={`w-6 h-6 text-gray-800 transition-transform duration-300 ${
              isHovered ? "rotate-[-360deg]" : ""
            }`}
          >
            {isHovered ? (
              <>
                {isCollapsed ? (
                  <g transform="matrix(-.042677 0 0 0.082233 14.800527-2.346849)">
                    <rect
                      width="86.804276"
                      height="275.340951"
                      rx="18"
                      ry="18"
                      transform="matrix(.46268 0.446962-.431773 0.446957 151.211515 28.539012)"
                      stroke-width="0"
                    />
                    <rect
                      width="86.804276"
                      height="275.340951"
                      rx="18"
                      ry="18"
                      transform="matrix(.446647-.462984 0.447251 0.431469 31.526416 152.659898)"
                      stroke-width="0"
                    />
                  </g>
                ) : (
                  <g transform="matrix(.042677 0 0 0.082233 5.199473-2.346849)">
                    <rect
                      width="86.804276"
                      height="275.340951"
                      rx="18"
                      ry="18"
                      transform="matrix(.46268 0.446962-.431773 0.446957 151.211515 28.539012)"
                      stroke-width="0"
                    />
                    <rect
                      width="86.804276"
                      height="275.340951"
                      rx="18"
                      ry="18"
                      transform="matrix(.446647-.462984 0.447251 0.431469 31.526416 152.659898)"
                      stroke-width="0"
                    />
                  </g>
                )}
              </>
            ) : (
              <rect x="8" y="0" width="3" height="20" rx="1" />
            )}
          </svg>
  )
}

export default CollapseIcon;
module.exports = {
  content: ['./index.html', './*/index.html'],
  theme: {extend: {
    colors: {deepspace:'#0a0514',cardbg:'#180c2a',
      copper:{400:'#fcd34d',500:'#f59e0b',600:'#b45309',700:'#92400e'},
      cyan:{400:'#d8b4fe',500:'#a855f7'}},
    fontFamily:{sans:['Inter','system-ui','sans-serif'],mono:['JetBrains Mono','monospace'],brand:['Inter','system-ui','sans-serif']},
    backgroundImage:{'grid-pattern':`url("data:image/svg+xml,%3Csvg width='40' height='40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v40H0V0zm20 20h20v20H20V20zM0 20h20v20H0V20zM20 0h20v20H20V0z' fill='%232a1850' fill-opacity='0.1' fill-rule='evenodd'/%3E%3C/svg%3E")`}
  }}
};

import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
  
    <div className="Academic Timetable">
     <center> <top><h1>Academic Timetable (EVEN SEM)</h1></top></center>
    <table className="timetable">
        <thead>
          <tr>
            <th>Day</th>
            <th>1</th>
            <th>2</th>
            <th>3</th>
            <th>4</th>
            <th>5</th>
            <th>6</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="day-cell">Mon</td>
            <td>25EC2101E-L <br/> RoomNo-L303</td>
            <td>25EC2101E-L <br/> RoomNo-L303</td>
            <td>25SC1204E-S <br/> RoomNo-L303</td>
            <td>25SC1204E-S <br/> RoomNo-L303</td>
            <td>25CS1201E-S <br/> RoomNo-L303</td>
            <td>25CS1201E-S <br/> RoomNo-L303</td>
          </tr>
          <tr>
            <td className="day-cell">Tue</td>
            <td>25MT1205E-L <br/> RoomNo-L303</td>
            <td>25MT1205E-L <br/> RoomNo-L303</td>
            <td>25SC1204E-S <br/> RoomNo-L303</td>
            <td>25SC1204E-S <br/> RoomNo-L303</td>
            <td>25CS1201E-S <br/> RoomNo-L303</td>
            <td>25CS1201E-S <br/> RoomNo-L303</td>
          </tr>
          <tr>
            <td className="day-cell">Wed</td>
            <td>25SC1204E-L <br/> RoomNo-L303</td>
            <td>25SC1204E-L <br/> RoomNo-L303</td>
            <td>25EC2101E-S <br/> RoomNo-L303</td>
            <td>25EC2101E-S <br/> RoomNo-L303</td>
            <td>25UC1204E-P <br/> RoomNo-L303</td>
            <td>25UC1204E-P <br/> RoomNo-L303</td>
          </tr>
          <tr>
            <td className="day-cell">Thu</td>
            <td>25SC1204E-P <br/> RoomNo-L303</td>
            <td>25SC1204E-P <br/> RoomNo-L303</td>
            <td>25EC2101E-S <br/> RoomNo-L303</td>
            <td>25EC2101E-S <br/> RoomNo-L303</td>
            <td>25UC1204E-P <br/> RoomNo-L303</td>
            <td>25UC1204E-P <br/> RoomNo-L303</td>
          </tr>
          <tr>
            <td className="day-cell">Fri</td>
            <td>25MT1205E-P <br/> RoomNo-L303</td>
            <td>25MT1205E-P <br/> RoomNo-L303</td>
            <td>25CS1201E-P <br/> RoomNo-L303</td>
            <td>25CS1201E-P <br/> RoomNo-L303</td>
            <td>25SC1204E-S <br/> RoomNo-L303</td>
            <td>25SC1204E-S <br/> RoomNo-L303</td>
          </tr>
          <tr>
            <td className="day-cell">Sat</td>
            <td>25MT1205E-P <br/> RoomNo-L303</td>
            <td>25MT1205E-P <br/> RoomNo-L303</td>
            <td>25CS1201E-P <br/> RoomNo-L303</td>
            <td>25CS1201E-P <br/> RoomNo-L303</td>
            <td>25SC1204E-S <br/> RoomNo-L303</td>
            <td>25SC1204E-S <br/> RoomNo-L303</td>
          </tr>
        </tbody>
      </table>
    
    </div>)
}

export default App

import { Tooltip } from 'react-tooltip'
import { VideoClipper } from './components/VideoClipper'

function App(): React.JSX.Element {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <VideoClipper />
      <Tooltip id="global" />
    </div>
  )
}

export default App

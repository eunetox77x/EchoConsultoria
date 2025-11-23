
import { Bubble } from "@typebot.io/react"

const TypebotWidget = () => {
  return (
    <Bubble
      typebot="echo-consultoria-v2"
      apiHost="https://typebot.io"
      theme={{
        button: {
          backgroundColor: "#8B5CF6"
        }
      }}
    />
  )
}

export default TypebotWidget
import { useState } from 'react'
import { Button } from 'tdesign-react'

export default function App() {
  const [count, setCount] = useState(0)
  return (
    <main style={{ padding: 24 }}>
      <h1>会员空间平台 · 工作台示例页</h1>
      <Button onClick={() => setCount(count + 1)}>点击 {count}</Button>
    </main>
  )
}
// ci smoke: full run
export const typeErrorProbe: string = 123

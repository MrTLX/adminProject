import Mock from 'mockjs'
import './user'

const bootstrap = () => {
  console.log('mock server is starting')
  Mock.setup({
    timeout: '200-600',
  })
}

export default bootstrap

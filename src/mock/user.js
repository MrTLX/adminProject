import Mock from 'mockjs'

Mock.mock('/api/user', 'get', {
  'list|10': [
    {
      'id|+1': 1,
      name: '@cname',
      'age|18-60': 1,
      email: '@email',
    },
  ],
})

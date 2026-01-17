import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import userRoutes from './users/index.js'
import roleRoutes from './roles/index.js'
import EmployeeRoutes from './employee/index.js' ///ไฟล์ที่ทำอันข้อสอบ

// import database
import db from './db/index.js'

const app = new Hono()

app.route('/api/users', userRoutes)
app.route('/api/roles', roleRoutes)
app.route('/api/employee',EmployeeRoutes)


serve({
    fetch: app.fetch,
    port: 3000,
    }, (info) => {
        console.log(`Server is running on http://localhost:${info.port}`)
    
})

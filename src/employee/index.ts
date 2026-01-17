import { Hono } from 'hono'
import * as z from 'zod'
import { zValidator } from '@hono/zod-validator'

const createemployeeSchema = z.object({
    name: z.string("กรุณากรอกชื่อ")
    .min(2,"ชื่อต้องมีความยาวอย่างน้อย 2 ตัวอักษร"),
    lastName: z.string("นามสกุลคุณมีไหม"),
    Position : z.string("โปรดแจ้งตำแหน่งของคุณ"),
    Salary : z.number("เงินที่คาดจะได้รับ")
    .max(5,"เงินที่คาดว่าได้รับไม่เกิน 5 ตัวอักษร"),
    hireDate : z.date("โปรดระบุวันที่จ้างงาน employee")
    .optional()
    
})


const EmployeeRoutes = new Hono()
    
EmployeeRoutes.get('/',(c) => {
    return c.json({ massage: 'list employee'})
})


EmployeeRoutes.put('/:id', (c) => {
    const { id } = c.req.param()
    return c.json ({ massage: `Employee ID here : ${id}`})
})

EmployeeRoutes.delete('/:id', (c) => {
    const { id } = c.req.param()
    return c.json ({ massage: `Employee ID here : ${id}`})
})


EmployeeRoutes.post('/',
    zValidator('json', createemployeeSchema)
    ,async (c) => {
    const body = await c.req.json ()
    return c.json({ massage: 'employee create' , data: body })
})

export default EmployeeRoutes
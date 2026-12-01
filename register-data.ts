export interface RegisterInfo{
        name:string,
        email:string,
        password:string,
        phone:string,
        birthday:string,
        gender:string
    }
export const  createData = (): RegisterInfo =>{
        return{
            name:'Khang',
            email:`test_${Date.now()}@gmail.com`,
            password:'Test@123',
            phone:'0923459432',
            birthday:'28/11/2000',
            gender:'Nam'
            
        }
    }
//     export interface RegisterInfo {
//     name: string
//     email: string
//     password: string
//     phone: string
//     birthday: string
//     gender: string
// }

// Tạo dữ liệu đăng ký hợp lệ
// export const createData = (): RegisterInfo => {
//     return {
//         name: 'Khang',
//         email: `test_${Date.now()}_${Math.random().toString(36).slice(2, 8)}@gmail.com`,
//         password: 'Test@123',
//         phone: '0923459432',
//         birthday: '28/11/2000',
//         gender: 'Nam'
//     }
// }

// Các bộ dữ liệu kiểm thử
export const registerTestData = {
    invalidEmail: {
        name: 'Khang',
        email: 'khang123',
        password: 'Test@123',
        phone: '0923459432',
        birthday: '28/11/2000',
        gender: 'Nam'
    },

    emptyEmail: {
        name: 'Khang',
        email: '',
        password: 'Test@123',
        phone: '0923459432',
        birthday: '28/11/2000',
        gender: 'Nam'
    },

    emptyPassword: {
        name: 'Khang',
        email: `test_${Date.now()}@gmail.com`,
        password: '',
        phone: '0923459432',
        birthday: '28/11/2000',
        gender: 'Nam'
    },

    weakPassword: {
        name: 'Khang',
        email: `test_${Date.now()}@gmail.com`,
        password: '123',
        phone: '0923459432',
        birthday: '28/11/2000',
        gender: 'Nam'
    },

    invalidPhone: {
        name: 'Khang',
        email: `test_${Date.now()}@gmail.com`,
        password: 'Test@123',
        phone: 'abc123',
        birthday: '28/11/2000',
        gender: 'Nam'
    },

    emptyName: {
        name: '',
        email: `test_${Date.now()}@gmail.com`,
        password: 'Test@123',
        phone: '0923459432',
        birthday: '28/11/2000',
        gender: 'Nam'
    },

    emptyBirthday: {
        name: 'Khang',
        email: `test_${Date.now()}@gmail.com`,
        password: 'Test@123',
        phone: '0923459432',
        birthday: '',
        gender: 'Nam'
    }
}


    
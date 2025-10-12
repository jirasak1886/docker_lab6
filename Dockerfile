# 1. ใช้ Node.js image เป็น base image
FROM node:20-alpine AS base

# 2. กำหนด working directory ภายใน container
WORKDIR /app

# 3. คัดลอก package.json และ lock file
COPY package*.json ./

# 4. ติดตั้ง dependencies
RUN npm install

# 5. คัดลอกไฟล์โค้ดทั้งหมดเข้ามาใน image
COPY . .

# 6. Build โปรเจกต์ Next.js
RUN npm run build

# 7. กำหนด Port ที่แอปพลิเคชันจะทำงาน
EXPOSE 3000

# 8. คำสั่งสำหรับรันแอปพลิเคชัน
CMD ["npm", "start"]


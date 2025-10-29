Here’s your setup and Postman testing guide — cleaned up and aligned neatly 👇

---

## ⚙️ Install & Run

```bash
npm install express jsonwebtoken bcryptjs body-parser
node app.js
```

Server runs on **[http://localhost:4000](http://localhost:4000)**

---

## 🧪 Testing in Postman

### 1️⃣ Register a User

**Method:** `POST`
**URL:** `http://localhost:4000/api/auth/register`
**Body (JSON):**

```json
{
  "username": "john",
  "password": "1234"
}
```

✅ **Response:**

```json
{
  "message": "User registered successfully"
}
```

---

### 2️⃣ Login to Get Token

**Method:** `POST`
**URL:** `http://localhost:4000/api/auth/login`
**Body (JSON):**

```json
{
  "username": "john",
  "password": "1234"
}
```

✅ **Response:**

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6..."
}
```

📝 Copy this token — you’ll need it for the next steps.

---

### 3️⃣ Create a Blog Post (Protected)

**Method:** `POST`
**URL:** `http://localhost:4000/api/blogs`
**Headers:**

```
Authorization: Bearer <your-token>
```

**Body (JSON):**

```json
{
  "title": "My First Blog",
  "content": "This is my first post using Node.js!"
}
```

✅ **Response:**

```json
{
  "id": 1,
  "title": "My First Blog",
  "content": "This is my first post using Node.js!",
  "author": "john"
}
```

---

### 4️⃣ Get All Blogs

**Method:** `GET`
**URL:** `http://localhost:4000/api/blogs`
✅ **Response:**

```json
[
  {
    "id": 1,
    "title": "My First Blog",
    "content": "This is my first post using Node.js!",
    "author": "john"
  }
]
```

---

### 5️⃣ Get Blog by ID

**Method:** `GET`
**URL:** `http://localhost:4000/api/blogs/1`
✅ **Response:**

```json
{
  "id": 1,
  "title": "My First Blog",
  "content": "This is my first post using Node.js!",
  "author": "john"
}
```

---

### 6️⃣ Update Blog (Protected)

**Method:** `PUT`
**URL:** `http://localhost:4000/api/blogs/1`
**Headers:**

```
Authorization: Bearer <your-token>
```

**Body (JSON):**

```json
{
  "title": "Updated Title"
}
```

✅ **Response:**

```json
{
  "id": 1,
  "title": "Updated Title",
  "content": "This is my first post using Node.js!",
  "author": "john"
}
```

---

### 7️⃣ Delete Blog (Protected)

**Method:** `DELETE`
**URL:** `http://localhost:4000/api/blogs/1`
**Headers:**

```
Authorization: Bearer <your-token>
```

✅ **Response:**

```json
{
  "message": "Blog deleted"
}
```

---

  

import { useEffect, useState } from 'react'
import { getAllPosts } from './services/post';
import { getAllUsers } from './services/user';
import { getAllComments } from './services/comment';


function App() {
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);
  const [comments, setComments] = useState([]);

  const getUsers = async () => {
    try {
      const data = await getAllUsers()
      setUsers(data.users)
      setPosts([])
      setComments([])

    } catch {
      console, log(error.message);

    }
  }

  const getPosts = async () => {
    try {
      const data = await getAllPosts()
      setPosts(data.posts)
      setUsers([])
      setComments([])


    } catch {
      console, log(error.message);

    }
  }

  const getComments = async () => {
    try {
      const data = await getAllComments()
      setComments(data.comments)
      setPosts([])
      setUsers([])

    } catch {
      console, log(error.message);

    }
  }

  useEffect(() => { getUsers() }, []);

  return (
    <div className='max-w-[1140px] w-[80%] mx-auto'>
      <div className="grid grid-cols-3 gap-6 mt-6">
        <button onClick={getUsers} className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-xl shadow-lg hover:scale-105 transform transition duration-300">
          Users
        </button>
        <button onClick={getPosts} className="px-6 py-3 bg-gradient-to-r from-green-400 to-blue-500 text-white font-semibold rounded-xl shadow-lg hover:scale-105 transform transition duration-300">
          Posts
        </button>
        <button onClick={getComments} className="px-6 py-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-semibold rounded-xl shadow-lg hover:scale-105 transform transition duration-300">
          Comments
        </button>
      </div>

      {users.length ? <>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
          {users.map((user) => (
            <div key={user.id} className="bg-white p-4 rounded-xl shadow-md hover:shadow-xl transition">
              <img src={user.image} alt={user.firstName} className="w-24 h-24 rounded-full mx-auto" />
              <h2 className="text-center font-semibold mt-2">{user.firstName} {user.lastName}</h2>
              <p className="text-center text-sm text-gray-500">{user.email}</p>
              <p className="text-center mt-1 text-xs text-gray-400">{user.role}</p>
            </div>
          ))}
        </div>
      </> : null
      }

      {
        posts.length ? <>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            {posts.map((post) => (
              <div key={post.id} className="bg-white p-4 rounded-xl shadow-md hover:shadow-xl transition">
                <h2 className="font-semibold text-lg">{post.title}</h2>
                <p className="text-gray-600 mt-2 text-sm">{post.body}</p>
                <div className="flex justify-between mt-3 text-xs text-gray-500">
                  <span>👍 {post.reactions.likes}</span>
                  <span>👎 {post.reactions.dislikes}</span>
                  <span>👁️ {post.views}</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-1">
                  {post.tags.map((tag, idx) => (
                    <span key={idx} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </> : null
      }

      {
        comments.length ? <>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            {comments.map((comment) => (
              <div key={comment.id} className="bg-white p-4 rounded-xl shadow-md hover:shadow-xl transition">
                <p className="text-gray-700">{comment.body}</p>
                <div className="flex justify-between items-center mt-3 text-xs text-gray-500">
                  <span>👍 {comment.likes}</span>
                  <span>by {comment.user.fullName}</span>
                </div>
              </div>
            ))}
          </div>

        </> : null
      }
    </div>
  );
}


export default App







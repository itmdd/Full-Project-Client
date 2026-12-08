import { useSelector} from "react-redux";
import { useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { getPosts,deletePost} from "../Features/PostSlice";
import { Table,Button} from "reactstrap";
import { Link,useNavigate } from "react-router-dom"; 
import moment from "moment";
const Posts = () => {
  const posts = useSelector((state) => state.posts.posts);
  const email = useSelector((state) => state.users.user.email);
  const userId = useSelector((state) => state.users.user._id);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleDelete=(postId)=>
  {
    dispatch(deletePost(postId));
  }
  useEffect(() => {
  dispatch(getPosts());
}, [dispatch]);

  return (
    <div className="postsContainer">
      <Table className="table table-striped">
        <tbody>
          {posts.map((post)=>(
          <tr key = {post._id}>
            <td>
              {post.email}
            </td>
            <td>
              {post.postMsg}
            </td>
            <td>
              {moment(post.createdAt).fromNow()}
            </td>
            <td>
              {email === post.email && (
              <Button color = "danger" 
              onClick={() => handleDelete(post._id)}> Delete</Button>
              )}
              </td>
          </tr>
          ))}
          
        </tbody>
      </Table>
    </div> 
  );
};

export default Posts;

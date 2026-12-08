import {Form,FormGroup,Input,Label,Button,Container,Row,Col,} from "reactstrap";
import {userSchemaValidation} from "../Validations/UserValidations";
import {useForm} from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { updateUser } from "../Features/UserSlice";
import {useParams} from "react-router-dom";
const UpdateUser = () => {
  const {user_email,user_name,user_password} =useParams();
  const [name,setname] = useState(user_name);
  const [email,setemail] = useState(user_email);
  const [password,setpassword] = useState(user_password);
  const [confirmPassword,setconfirmPassword] = useState(user_password);
const{register,
      handleSubmit,
      formState :{errors},
} = useForm({
  resolver:yupResolver(userSchemaValidation)
});
const dispatch= useDispatch();
const handleUpdate=(data)=>
{
    const userData= {
      name:data.name,
      email:data.email,
      password:data.password,
    }
    dispatch(updateUser(userData));
    alert("Update Sucessfully!")
}
    return (
    <Container>
      <Row className="formrow">
        <Col className="columndiv1" >
          <Form className="div-form" onSubmit={handleSubmit(handleUpdate)}>
            <section className="form">
              <FormGroup className="form-group">
                <h1>Update User</h1>
                <input
                  type="text"
                  className="form-control"
                  id="name"
                  value = {name}
                  {...register("name",
                  {onChange:(e)=>setname(e.target.value)})}
                />
                <p className="error">{errors.name?.message}</p>
              </FormGroup>
              <FormGroup className="form-group">
                <input
                  type="text"
                  className="form-control"
                  id="email"
                  value={email} readOnly
                  {...register("email",
                  {onChange:(e)=>setemail(e.target.value)})}
                />
                <p className="error">{errors.email?.message}</p>
              </FormGroup>
              <FormGroup className="form-group">
                <input
                  type="password"
                  className="form-control"
                  id="password"
                  value = {password}      
                  {...register("password",
                    {onChange:(e)=>setpassword(e.target.value)}
                  )}          
                />
                 <p className="error">{errors.password?.message}</p>
              </FormGroup>
              <FormGroup className="form-group">
                <input
                  type="password"
                  className="form-control"
                  id="confirmPassword"
                  value = {password}     
                  {...register("confirmPassword",
                    {onChange:(e)=>setconfirmPassword(e.target.value)}
                  )}           
                />    
                <p className="error">{errors.confirmPassword?.message}</p>             
              </FormGroup>
              <Button color="primary" className="button">
                Update User
              </Button>
            </section>
          </Form>
        </Col>
      </Row>
      </Container>
      );
}
export default UpdateUser;



const jscode = () => {
    const fullname="Aqsa Aslam ";
    const userdata={
        name:"Hadia",
        age: 26,
        email:"aqsaaslam@gmail.com"
    }
 const arr=["Red", "Green", "Blue", "Orange", "Purple", "Pink"]
 const Myimg="https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y2Fyc3xlbnwwfHwwfHx8Mg%3D%3D";


  return (
    <div>
      <h1>{fullname?fullname:"Name is Invalid"}</h1>
      <h2>{userdata.name}</h2>
      <h2>{userdata.age}</h2>
      <h2>{userdata.email}</h2>
      <h2>Colors: {arr[0]}</h2>
      <h2>Colors: {arr[1]}</h2>
      <h2>Colors: {arr[2]}</h2>
      <h2>Colors: {arr[3]}</h2>
      <h2>Colors: {arr[4]}</h2>
      <h2>Colors: {arr[5]}</h2>
      <input type="text" name="" value={userdata.email} id="" />
      <img src={Myimg} alt="image not found" className="w-60 h-60" />
    </div>
  )
}

export default jscode

import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import EditIcon from "@mui/icons-material/Edit";
import CheckIcon from "@mui/icons-material/Check";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import { TodoContext } from "../contexts/todoContext";
import { useContext , useState } from "react";
import Button from '@mui/material/Button';
// IMPORT DELETE MODAL
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import TextField from '@mui/material/TextField';



export default function Todo({ todo }) {
  const {todoss , setTodo} = useContext(TodoContext)
  const [showModalDelelte , setShowModalDelete] = useState(false)
  const [showModalEdit , setShowModalEdit] = useState(false)
  const [updateTodo , setUpdateTodo] = useState ({ title :todo.titre , detail:todo.details})

  
  function handelCHeckButton() {
    const updateTodo = todoss.map((t)=>{

        if(t.id === todo.id)
        {
          t.isDone = !t.isDone;
        }
        return t
      })
      setTodo(updateTodo) 
      localStorage.setItem("mytodo", JSON.stringify(updateTodo));

  }

  function handelClose(){
    setShowModalDelete(false)
  }
  

  function deleteButton(){
    setShowModalDelete(true)
  }

  function DeleteTask(){
    const newT = todoss.filter((t)=>{

     return t.id !== todo.id
    })

    setTodo(newT)
    localStorage.setItem("mytodo", JSON.stringify(updateTodo));
  }

  function handelCloseEdit(){
    setShowModalEdit(false)
  }
  function handelEditeButton(){
    setShowModalEdit(true)
  }

  function EditeTaskConfirm(){

    const NewTodoEdited = todoss.map((t)=>{

      if(t.id === todo.id){
        return{...t , titre:updateTodo.title , details : updateTodo.detail} 
      }else{
        return t
      }
    })
    setTodo(NewTodoEdited)
    setShowModalEdit(false)
    localStorage.setItem("mytodo", JSON.stringify(updateTodo));
  }
  return (
    <>
    {/* DELETE MODAL */}
    <Dialog
  open={showModalDelelte}
  onClose={handelClose}
  fullWidth
  maxWidth="xs"
  PaperProps={{
    sx: {
      background: "white",
      borderRadius: "20px",
      boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
      padding: 3,
    },
  }}
>
  <DialogTitle
    id="alert-dialog-title"
    sx={{
      fontSize: "1.8rem",
      fontWeight: "bold",
      textAlign: "center",
      color: "red",
      mb: 1,
    }}
  >
   Supprimer la Tâche
  </DialogTitle>

  <DialogContent>
    <DialogContentText
      id="alert-dialog-description"
      sx={{
        textAlign: "center",
        fontSize: "1rem",
        color: "black",
        mb: 2,
      }}
    >
      Vous êtes sûr de vouloir supprimer cette tâche ? Cette action est définitive.
    </DialogContentText>
  </DialogContent>

  <DialogActions sx={{ justifyContent: "space-between", mt: 2 }}>
    <Button
      onClick={() => setShowModalDelete(false)}
      sx={{
        border: "1px solid black",
        color: "black",
        borderRadius: 3,
        px: 3,
        '&:hover': {
          backgroundColor: "#fff3e0",
        },
      }}
    >
      Retour
    </Button>

    <Button
      onClick={DeleteTask}
      sx={{
        backgroundColor: "red",
        color: "white",
        borderRadius: 3,
        px: 3,
        '&:hover': {
          backgroundColor: "#d32f2f",
        },
      }}
      autoFocus
    >
      Supprimer
    </Button>
  </DialogActions>
</Dialog>
    {/* ==DELETE MODAL== */}

    {/* EDIT MODAL */}
    <Dialog
  open={showModalEdit}
  onClose={handelCloseEdit}
  fullWidth
  maxWidth="sm"
  PaperProps={{
    sx: {
      background: "linear-gradient(135deg, #e3f2fd, #ffffff)",
      borderRadius: "20px",
      boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
      padding: 4,
    },
  }}
>
  <DialogTitle
    sx={{
      fontSize: "2rem",
      fontWeight: "bold",
      textAlign: "center",
      color: "#0d47a1",
      mb: 2,
    }}
  >
   Modifier la Tâche
  </DialogTitle>

  <DialogContent>
    <TextField
      label="Titre de la tâche"
      fullWidth
      variant="filled"
      value={updateTodo.title}
      onChange={(e) =>
        setUpdateTodo({ ...updateTodo, title: e.target.value })
      }
      sx={{
        mb: 3,
        input: { backgroundColor: "white", borderRadius: 2 },
      }}
    />

    <TextField
      label="Détails"
      fullWidth
      multiline
      rows={4}
      variant="filled"
      value={updateTodo.detail}
      onChange={(e) =>
        setUpdateTodo({ ...updateTodo, detail: e.target.value })
      }
      sx={{
        mb: 3,
        textarea: { backgroundColor: "white", borderRadius: 2 },
      }}
    />
  </DialogContent>

  <DialogActions sx={{ justifyContent: "space-between", mt: 2 }}>
    <Button
      onClick={() => setShowModalEdit(false)}
      sx={{
        border: "1px solid #0d47a1",
        color: "#0d47a1",
        borderRadius: 3,
        px: 3,
        '&:hover': {
          backgroundColor: "#e3f2fd",
        },
      }}
    >
      Annuler
    </Button>

    <Button
      onClick={EditeTaskConfirm}
      sx={{
        backgroundColor: "#0d47a1",
        color: "white",
        borderRadius: 3,
        px: 3,
        '&:hover': {
          backgroundColor: "#1565c0",
        },
      }}
    >
      Enregistrer
    </Button>
  </DialogActions>
</Dialog>
      
    {/* ==Edite MODAL== */}
      <Card
        className="todoCard"
        sx={{ minWidth: 275, backgroundColor: "#052e80", marginTop: "10px" }}
      >
        <CardContent>
          <Grid container spacing={2}>
            <Grid size={8}>
              <Typography
                variant="h4"
                component="div"
                style={{ textAlign: "left", color: "white", textDecoration:todo.isDone ? 'line-through' : 'none' }}
              >
                {todo.titre}
              </Typography>
              <Typography
                variant="h8"
                component="div"
                style={{ textAlign: "left", color: "white" }}
              >
                {todo.details}
              </Typography>
            </Grid>

            <Grid
              size={4}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <IconButton
                onClick={() => {
                  handelCHeckButton();
                }}
                className="ButonIcons"
                aria-label="delete"
                style={{
                  color: todo.isDone ? "white" :"green" ,
                  backgroundColor: todo.isDone ? "green" :"white" ,
                  border: "solid green 2px",
                }}
              >
                <CheckIcon />
              </IconButton>
              <IconButton
                className="ButonIcons"
                aria-label="delete"
                style={{
                  color: "blue",
                  backgroundColor: "white",
                  border: "solid blue 2px",
                }}
              >
                <EditIcon onClick={handelEditeButton} />
              </IconButton>
              <IconButton
                className="ButonIcons"
                aria-label="delete"
                style={{
                  color: "red",
                  backgroundColor: "white",
                  border: "solid red 2px",
                }}
              >
                <DeleteIcon onClick={deleteButton} />
              </IconButton>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  );
}

/* eslint-disable react-hooks/exhaustive-deps */
import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Todo from "./Todo";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import { v4 as uuidv4 } from "uuid";
import { useState, useContext } from "react";
import { TodoContext } from "../contexts/todoContext";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import ToggleButton from "@mui/material/ToggleButton";

export default function TodoList() {
  const { todoss, setTodo } = useContext(TodoContext);
  const [inputValue, setInputValue] = useState("");
  const [todoType, setTodoType] = useState("toutes");

  const completedTodos = todoss.filter((t) => {
    return t.isDone;
  });

  const nonCompletedTodos = todoss.filter((t) => {
    return !t.isDone;
  });

  let todoAfficher = todoss;

  if (todoType === "fait") {
    todoAfficher = completedTodos;
  } else if (todoType === "non-fait") {
    todoAfficher = nonCompletedTodos;
  } else {
    todoAfficher = todoss;
  }

  function changeTodoType(e) {
    setTodoType(e.target.value);
  }
  const todos = todoAfficher.map((t) => {
    return <Todo key={t.id} todo={t} />;
  });

  function handelAddButon() {
    const newTodo = {
      id: uuidv4(),
      titre: inputValue,
      details: "",
      isDone: false,
    };

    const newUpdateTodos = [...todoss, newTodo];
    setTodo(newUpdateTodos);
    setInputValue("");

    localStorage.setItem("mytodo", JSON.stringify(newUpdateTodos));
  }

  return (
    <Container maxWidth="sm" sx={{ maxHeight: "100vh", padding: "20px" }}>
      {/* card */}
      <Card sx={{ minWidth: 275 }}>
        <CardContent>
          <Typography variant="h3" component="div">
            Mes tâches
          </Typography>
          <hr />

          {/* button group */}
          <ToggleButtonGroup
            variant="outlined"
            exclusive
            value={todoType}
            onChange={changeTodoType}
            aria-label="Basic button group"
            sx={{
              display: "flex",
              justifyContent: "center",
              
              my: 2,
            }}
          >
            <ToggleButton
              value="toutes"
              sx={{
                textTransform: "capitalize",
                borderRadius: "8px",
                px: 3,
                fontWeight: "500",
                "&.Mui-selected": {
                  backgroundColor: "#1976d2",
                  color: "white",
                  borderColor: "#1976d2",
                },
              }}
            >
              toutes
            </ToggleButton>

            <ToggleButton
              value="fait"
              sx={{
                textTransform: "capitalize",
                borderRadius: "8px",
                px: 3,
                fontWeight: "500",
                "&.Mui-selected": {
                  backgroundColor: "#4caf50",
                  color: "white",
                  borderColor: "#4caf50",
                },
              }}
            >
              fait
            </ToggleButton>

            <ToggleButton
              value="non-fait"
              sx={{
                textTransform: "capitalize",
                borderRadius: "8px",
                px: 3,
                fontWeight: "500",
                "&.Mui-selected": {
                  backgroundColor: "#f57c00",
                  color: "white",
                  borderColor: "#f57c00",
                },
              }}
            >
              non-fait
            </ToggleButton>
          </ToggleButtonGroup>
          {/* button group */}

          {/* todo */}
          {todos}
          {/* todo */}

          {/* addInput + buttonInput */}
          <Grid
            container
            spacing={2}
            style={{
              marginTop: "10px",
              display: "flex",
              alignItems: "space-around",
            }}
          >
            <Grid size={8}>
              <TextField
                id="outlined-basic"
                label="nom de la tache"
                variant="outlined"
                fullWidth
                value={inputValue}
                onChange={(e) => {
                  setInputValue(e.target.value);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handelAddButon();
                  }
                }}
              />
            </Grid>
            <Grid size={4}>
              <Button
                variant="contained"
                fullWidth
                sx={{ height: "100%" }}
                onClick={() => {
                  handelAddButon();
                }}
                disabled={inputValue >= 0 }
              >
                Ajouter
              </Button>
            </Grid>
          </Grid>
          {/* addInput + buttonInput */}
        </CardContent>
      </Card>
      {/* card */}
    </Container>
  );
}

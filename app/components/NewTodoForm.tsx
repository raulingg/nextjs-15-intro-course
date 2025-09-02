import { createTodo }  from '@/app/actions/todoActions'

const NewTodoForm = () => {
  return (
    <form action={createTodo}>
      <input type="text" placeholder="Title"  name='title'/>
      <input type="text" placeholder="Content" name='content' />
      <button type="submit">Create</button>
    </form>
  );
};

export default NewTodoForm;

import React, { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { TaskStatus, TaskStatusList } from '../utils/enum';
import KanbanColumnHeader from './KanbanColumnHeader';
import KanbanCard from './KanbanCard';

const boards = [
  TaskStatus.OPEN,
  TaskStatus.IN_PROGRESS,
  TaskStatus.RESOLVED,
  TaskStatus.CLOSE
];

// helper to reorder items within the same list
const reorder = (list, startIndex, endIndex) => {
  const result = Array.from(list);
  const [removed] = result.splice(startIndex, 1);
  result.splice(endIndex, 0, removed);
  return result;
};

const Kanban = ({ data }) => {
  const [tasks, setTasks] = useState(() => {
    const initial = {
      [TaskStatus.OPEN]: [],
      [TaskStatus.IN_PROGRESS]: [],
      [TaskStatus.RESOLVED]: [],
      [TaskStatus.CLOSE]: []
    };
    data?.forEach(task => {
      const normalizedStatus = task.status?.toUpperCase();
      if (initial[normalizedStatus]) {
        initial[normalizedStatus].push(task);
      } else {
        console.warn(`Unexpected status: ${task.status}`, task);
      }
    });

    return initial;
  });


  useEffect(()=>{
    console.log({data})
  },[])

  useEffect(()=>{
    console.log({tasks})
  },[tasks])

  const onDragEnd = result => {
    const { source, destination } = result;
    // dropped outside a droppable
    if (!destination) return;

    // dropped in same column
    if (source.droppableId === destination.droppableId) {
      const reordered = reorder(
        tasks[source.droppableId],
        source.index,
        destination.index
      );
      setTasks(prev => ({
        ...prev,
        [source.droppableId]: reordered
      }));
    } else {
      // moved to a different column
      const sourceList = Array.from(tasks[source.droppableId]);
      const [moved] = sourceList.splice(source.index, 1);
      const destList = Array.from(tasks[destination.droppableId]);
      destList.splice(destination.index, 0, moved);

      setTasks(prev => ({
        ...prev,
        [source.droppableId]: sourceList,
        [destination.droppableId]: destList
      }));
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="flex overflow-x-auto">
          {boards.map(board => (
            <div
              key={board}
              className="flex-1 mx-2 bg-neutral/5 p-1.5 rounded-md min-w-[200px]"
            >
              <KanbanColumnHeader board={board} taskCount={tasks[board].length} />
              <Droppable droppableId={board}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className="max-h-[calc(100vh-300px)] min-h-[50dvh] py-1.5 overflow-auto"
                  >
                    {tasks[board].map((task, index) => (
                     <Draggable key={String(task.id)} draggableId={String(task.id)} index={index}>

                        {(provided, snapshot) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                          >
                            <KanbanCard task={task} />
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>
          ))}
        </div>
      </DragDropContext>
    </div>
  );
};

export default Kanban;

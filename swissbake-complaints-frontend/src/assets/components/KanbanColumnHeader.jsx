import React from 'react'
import { snakeCaseToTitleCase } from '../utils/common'
import { TaskStatus } from '../utils/enum';
import { CircleDashedIcon, CircleIcon, CircleCheckIcon, CircleDotDashedIcon,CircleDotIcon, PlusIcon } from 'lucide-react';
import {Chip} from "@heroui/chip";
import { Button } from '@heroui/react';

const statusIconMap={
    [TaskStatus.OPEN]:(
        <CircleDashedIcon className='size-[18px] text-pink-400'/>
    ), 
    [TaskStatus.CLOSE]:(
        <CircleIcon className='size-[18px] text-red-400'/>
    ),
    [TaskStatus.IN_PROGRESS]:(
        <CircleDotDashedIcon className='size-[18px] text-yellow-500'/>
    ),
    [TaskStatus.RESOLVED]:(
        <CircleCheckIcon className='size-[18px] text-emerald-400'/>
    ),
}

const colorMap={
    [TaskStatus.BACKLOG]:"pink"
}


const KanbanColumnHeader = ({board, taskCount}) => {
 
    const icon = statusIconMap[board]
 
    return (
    <div className='flex itemsc-center justify-between px-2 py-1.5'>
        <div className="flex items-center gap-x-2">
          {icon}
           <h2 className='text-sm font-bold'>{snakeCaseToTitleCase(board)}</h2>
           <Chip size='sm' variant='flat' color='default'>{taskCount}</Chip> 
        </div>
        <Button onPress={()=>{}} variant='light' size='sm'  isIconOnly ><PlusIcon className='size-4 text-neutral-500'/></Button>
    </div>
  )
}

export default KanbanColumnHeader
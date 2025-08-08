import { Head, router } from '@inertiajs/react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Plus, Pencil, Trash2, CheckCircle2, XCircle, Calendar, List, CheckCircle, Search, ChevronLeft, ChevronRight} from 'lucide-react'
import { Link } from '@inertiajs/react'
import appLayout from '@/layouts/app-layout'
import { type BreadcrumbItem } from '@/types'
import { useState, useEffect } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {Textarea}  from '@/components/ui/textarea'
import { useForm } from '@inertiajs/react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select' 


interface Task {
    id: number
    title: string
    description: string | null
    is_completed: boolean
    due_date: string | null
    list_id: number
    list: {
        id: number
        title: string
    }
}

interface List {
    id: number
    title: string
}

interface Props {
    tasks: {
        data: Task[]
        current_page: number
        last_page: number
        per_page: number
        total: number
        from: number
        to: number
    }
    lists: List[]
    filters: {
      search: string
      filter: string  
    }
    flash?:{
        success?: string
        error?: string
    }
}
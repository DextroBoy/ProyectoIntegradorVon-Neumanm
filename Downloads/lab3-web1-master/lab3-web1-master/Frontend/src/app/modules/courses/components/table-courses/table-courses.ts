import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Button } from '../../../shared/components/button/button';
import { ButtonConfig } from '../../../shared/interfaces/button';
import { Course } from '../../interfaces/course';
import {
  TableCoursesAction,
  TableCoursesEvent,
} from '../../interfaces/table-courses';

@Component({
  selector: 'app-table-courses',
  imports: [Button],
  templateUrl: './table-courses.html',
})
export class TableCourses {
  @Input() courses: Course[] = [];
  @Output() onClickActions = new EventEmitter<TableCoursesEvent>();

  configDetailButton: ButtonConfig = {
    id: 'detail-course',
    type: 'primary',
    icon: 'eye',
    outline: true,
    size: 'sm',
  };

  configEditButton: ButtonConfig = {
    id: 'update-course',
    type: 'warning',
    icon: 'pencil-square',
    outline: true,
    size: 'sm',
  };

  configDeleteButton: ButtonConfig = {
    id: 'delete-course',
    type: 'danger',
    icon: 'trash',
    outline: true,
    size: 'sm',
  };

  click(id: number, action: TableCoursesAction): void {
    this.onClickActions.emit({ id, action });
  }
}

export class Student {
  constructor(
    public readonly fullName: string,
    public readonly group: string,
    public readonly course: number,
  ) {}

  getInfo(): string {
    return `${this.fullName}, группа ${this.group}, ${this.course} курс`
  }
}

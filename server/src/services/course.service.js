import Course from "../models/course.model.js";

export const createCourseService = async (data, userId) => {
const course = await Course.create({
...data,
createdBy: userId
});

return course;
};

export const getAllCoursesService = async () => {
const courses = await Course.find().sort({ createdAt: -1 });

return courses;
};

export const getCourseByIdService = async (courseId) => {
const course = await Course.findById(courseId);

if (!course) {
throw new Error("Course not found");
}

return course;
};

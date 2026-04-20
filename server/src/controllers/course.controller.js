import {
createCourseService,
getAllCoursesService,
getCourseByIdService
} from "../services/course.service.js";

// Create course (Admin)
export const createCourse = async (req, res) => {
const course = await createCourseService(req.body, req.user._id);

res.status(201).json({
success: true,
course
});
};

// Get all courses
export const getAllCourses = async (req, res) => {
const courses = await getAllCoursesService();

res.status(200).json({
success: true,
courses
});
};

// Get single course
export const getCourseById = async (req, res) => {
const course = await getCourseByIdService(req.params.id);

res.status(200).json({
success: true,
course
});
};

 // دادههای نمونه برای درسها
        const courses = {
            1: {
                name: "خبرنگاری حرفهای آنلاین",
                capacity: 20,
                students: []
            },
            2: {
                name: "فن بیان و گویندگی آنلاین",
                capacity: 15,
                students: []
            },
            3: {
                name: "روانشناسی ارتباطات آنلاین",
                capacity: 10,
                students: []
            }
        };

        // دادههای مدیریتی
        let adminData = {
            admins: [
                { id: 1, name: "ادمین اصلی", email: "csilent030@gmail.com", password: "admin123", role: "super", created: new Date().toLocaleDateString('fa-IR') }
            ],
            students: [],
            siteSettings: {
                title: "آکادمی نخبگان ستاری",
                description: "مرکز تخصصی آموزشهای حرفهای در کاپیسا افغانستان",
                phone: "0792371380",
                email: "info@setare-academy.af"
            }
        };

        // بارگذاری دادهها از localStorage
        function loadAdminData() {
            const savedData = localStorage.getItem('adminData');
            if (savedData) {
                adminData = JSON.parse(savedData);
            }
        }

        // ذخیره دادهها در localStorage
        function saveAdminData() {
            localStorage.setItem('adminData', JSON.stringify(adminData));
        }

        // بررسی لاگین ادمین
        function checkAdminLogin() {
            const loggedInAdmin = localStorage.getItem('loggedInAdmin');
            if (loggedInAdmin) {
                showAdminDashboard();
            }
        }

        // نمایش داشبورد مدیریت
        function showAdminDashboard() {
            document.getElementById('adminDashboard').style.display = 'block';
            updateAdminStats();
            loadCoursesTable();
            loadStudentsTable();
            loadAdminsTable();
        }

        // بهروزرسانی آمار داشبورد
        function updateAdminStats() {
            // محاسبه آمار
            const totalCourses = Object.keys(courses).length;
            const totalStudents = adminData.students.length;
            const activeCourses = Object.values(courses).filter(course => course.status !== 'inactive').length;
            const today = new Date().toLocaleDateString('fa-IR');
            const todayRegistrations = adminData.students.filter(student => student.registrationDate === today).length;
            
            // بهروزرسانی مقادیر
            document.getElementById('totalCourses').textContent = totalCourses;
            document.getElementById('totalStudents').textContent = totalStudents;
            document.getElementById('activeCourses').textContent = activeCourses;
            document.getElementById('todayRegistrations').textContent = todayRegistrations;
            
            // بهروزرسانی آخرین ثبتنامها
            const recentRegistrations = adminData.students.slice(-5).reverse();
            const tbody = document.getElementById('recentRegistrations');
            tbody.innerHTML = '';
            
            recentRegistrations.forEach(student => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${student.name}</td>
                    <td>${student.course}</td>
                    <td>${student.registrationDate}</td>
                    <td><span style="color: var(--success);">فعال</span></td>
                `;
                tbody.appendChild(tr);
            });
        }

        // بارگذاری جدول دورهها
        function loadCoursesTable() {
            const tbody = document.getElementById('coursesList');
            tbody.innerHTML = '';
            
            Object.keys(courses).forEach(courseId => {
                const course = courses[courseId];
                const registeredCount = course.students ? course.students.length : 0;
                
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${course.name}</td>
                    <td>${course.duration || 'تعریف نشده'} ماه</td>
                    <td>${course.capacity} نفر</td>
                    <td>${registeredCount} نفر</td>
                    <td>${course.status === 'inactive' ? '<span style="color: var(--danger);">غیرفعال</span>' : '<span style="color: var(--success);">فعال</span>'}</td>
                    <td>
                        <button class="btn-edit" onclick="editCourse(${courseId})">ویرایش</button>
                        <button class="btn-delete" onclick="deleteCourse(${courseId})">حذف</button>
                    </td>
                `;
                tbody.appendChild(tr);
            });
        }

        // بارگذاری جدول دانشجویان
        function loadStudentsTable() {
            const tbody = document.getElementById('studentsList');
            tbody.innerHTML = '';
            
            adminData.students.forEach((student, index) => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${student.name}</td>
                    <td>${student.email}</td>
                    <td>${student.courses ? student.courses.join(', ') : 'بدون دوره'}</td>
                    <td>${student.registrationDate}</td>
                    <td>
                        <button class="btn-edit" onclick="editStudent(${index})">ویرایش</button>
                        <button class="btn-delete" onclick="deleteStudent(${index})">حذف</button>
                    </td>
                `;
                tbody.appendChild(tr);
            });
        }

        // بارگذاری جدول ادمینها
        function loadAdminsTable() {
            const tbody = document.getElementById('adminsList');
            tbody.innerHTML = '';
            
            adminData.admins.forEach((admin, index) => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${admin.name}</td>
                    <td>${admin.email}</td>
                    <td>${admin.role === 'super' ? 'سوپر ادمین' : 'ادمین'}</td>
                    <td>${admin.created}</td>
                    <td>
                        ${admin.role !== 'super' ? `
                            <button class="btn-edit" onclick="editAdmin(${index})">ویرایش</button>
                            <button class="btn-delete" onclick="deleteAdmin(${index})">حذف</button>
                        ` : 'غیرقابل ویرایش'}
                    </td>
                `;
                tbody.appendChild(tr);
            });
        }

        // ویرایش دوره
        function editCourse(courseId) {
            const course = courses[courseId];
            document.getElementById('editCourseId').value = courseId;
            document.getElementById('courseName').value = course.name;
            document.getElementById('courseDuration').value = course.duration || '';
            document.getElementById('courseCapacity').value = course.capacity;
            document.getElementById('courseStatus').value = course.status || 'active';
            document.getElementById('courseDescription').value = course.description || '';
            
            document.getElementById('courseFormTitle').textContent = 'ویرایش دوره';
            document.getElementById('courseForm').style.display = 'block';
        }

        // حذف دوره
        function deleteCourse(courseId) {
            if (confirm('آیا از حذف این دوره اطمینان دارید؟')) {
                delete courses[courseId];
                loadCoursesTable();
                updateAdminStats();
                saveAdminData();
            }
        }

        // حذف دانشجو
        function deleteStudent(index) {
            if (confirm('آیا از حذف این دانشجو اطمینان دارید؟')) {
                adminData.students.splice(index, 1);
                loadStudentsTable();
                updateAdminStats();
                saveAdminData();
            }
        }

        // حذف ادمین
        function deleteAdmin(index) {
            if (adminData.admins[index].role === 'super') {
                alert('سوپر ادمین قابل حذف نیست!');
                return;
            }
            
            if (confirm('آیا از حذف این ادمین اطمینان دارید؟')) {
                adminData.admins.splice(index, 1);
                loadAdminsTable();
                saveAdminData();
            }
        }

        // رویدادهای پس از بارگذاری صفحه
        document.addEventListener('DOMContentLoaded', function() {
            loadAdminData();
            checkAdminLogin();
            
            // اسکرول هدر
            window.addEventListener('scroll', function() {
                const header = document.getElementById('header');
                if (window.scrollY > 100) {
                    header.classList.add('sticky');
                } else {
                    header.classList.remove('sticky');
                }
            });
            
            // دکمه ورود به بخش مدیریت
            document.getElementById('adminLoginBtn').addEventListener('click', function() {
                document.getElementById('adminLoginModal').style.display = 'flex';
            });
            
            // فرم ورود ادمین
            document.getElementById('adminLoginForm').addEventListener('submit', function(e) {
                e.preventDefault();
                const email = document.getElementById('adminEmail').value;
                const password = document.getElementById('adminPassword').value;
                
                const admin = adminData.admins.find(a => a.email === email && a.password === password);
                
                if (admin) {
                    localStorage.setItem('loggedInAdmin', JSON.stringify(admin));
                    document.getElementById('adminLoginModal').style.display = 'none';
                    showAdminDashboard();
                } else {
                    document.getElementById('adminLoginMessage').textContent = 'ایمیل یا رمز عبور اشتباه است!';
                }
            });
            
            // خروج از سیستم
            document.getElementById('adminLogout').addEventListener('click', function() {
                localStorage.removeItem('loggedInAdmin');
                document.getElementById('adminDashboard').style.display = 'none';
            });
            
            // منوی ناوبری داشبورد
            document.querySelectorAll('.admin-nav-link').forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    const sectionId = this.getAttribute('data-section');
                    
                    // حذف کلاس active از همه لینکها
                    document.querySelectorAll('.admin-nav-link').forEach(l => l.classList.remove('active'));
                    // اضافه کردن کلاس active به لینک فعلی
                    this.classList.add('active');
                    
                    // مخفی کردن همه بخشها
                    document.querySelectorAll('.admin-section').forEach(s => s.classList.remove('active'));
                    // نمایش بخش انتخاب شده
                    document.getElementById(`${sectionId}-section`).classList.add('active');
                });
            });
            
            // فرم مدیریت دورهها
            document.getElementById('addCourseBtn').addEventListener('click', function() {
                document.getElementById('editCourseId').value = '';
                document.getElementById('courseFormTitle').textContent = 'افزودن دوره جدید';
                document.getElementById('courseEditForm').reset();
                document.getElementById('courseForm').style.display = 'block';
            });
            
            document.getElementById('cancelCourseEdit').addEventListener('click', function() {
                document.getElementById('courseForm').style.display = 'none';
            });
            
            document.getElementById('courseEditForm').addEventListener('submit', function(e) {
                e.preventDefault();
                const courseId = document.getElementById('editCourseId').value;
                const courseData = {
                    name: document.getElementById('courseName').value,
                    duration: document.getElementById('courseDuration').value,
                    capacity: parseInt(document.getElementById('courseCapacity').value),
                    status: document.getElementById('courseStatus').value,
                    description: document.getElementById('courseDescription').value
                };
                
                if (courseId) {
                    // ویرایش دوره موجود
                    courses[courseId] = { ...courses[courseId], ...courseData };
                } else {
                    // افزودن دوره جدید
                    const newId = Math.max(...Object.keys(courses).map(Number)) + 1;
                    courses[newId] = { ...courseData, students: [] };
                }
                
                document.getElementById('courseForm').style.display = 'none';
                loadCoursesTable();
                updateAdminStats();
                saveAdminData();
            });
            
            // فرم مدیریت ادمینها
            document.getElementById('addAdminBtn').addEventListener('click', function() {
                document.getElementById('editAdminId').value = '';
                document.getElementById('adminFormTitle').textContent = 'افزودن ادمین جدید';
                document.getElementById('adminEditForm').reset();
                document.getElementById('adminForm').style.display = 'block';
            });
            
            document.getElementById('cancelAdminEdit').addEventListener('click', function() {
                document.getElementById('adminForm').style.display = 'none';
            });
            
            document.getElementById('adminEditForm').addEventListener('submit', function(e) {
                e.preventDefault();
                const adminId = document.getElementById('editAdminId').value;
                const adminDataForm = {
                    name: document.getElementById('adminName').value,
                    email: document.getElementById('adminEmail').value,
                    password: document.getElementById('adminPassword').value,
                    role: document.getElementById('adminRole').value,
                    created: new Date().toLocaleDateString('fa-IR')
                };
                
                if (adminId) {
                    // ویرایش ادمین موجود
                    adminData.admins[adminId] = adminDataForm;
                } else {
                    // افزودن ادمین جدید
                    adminData.admins.push(adminDataForm);
                }
                
                document.getElementById('adminForm').style.display = 'none';
                loadAdminsTable();
                saveAdminData();
            });
            
            // فرم تنظیمات عمومی
            document.getElementById('generalSettings').addEventListener('submit', function(e) {
                e.preventDefault();
                adminData.siteSettings = {
                    title: document.getElementById('siteTitle').value,
                    description: document.getElementById('siteDescription').value,
                    phone: document.getElementById('contactPhone').value,
                    email: document.getElementById('contactEmail').value
                };
                
                saveAdminData();
                alert('تنظیمات با موفقیت ذخیره شد!');
            });
            
            // پشتیبانگیری از دادهها
            document.getElementById('backupData').addEventListener('click', function() {
                const dataStr = JSON.stringify({ courses, adminData });
                const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
                
                const exportFileDefaultName = `setare-academy-backup-${new Date().toISOString().split('T')[0]}.json`;
                
                const linkElement = document.createElement('a');
                linkElement.setAttribute('href', dataUri);
                linkElement.setAttribute('download', exportFileDefaultName);
                linkElement.click();
            });
            
            // بازیابی دادهها
            document.getElementById('restoreData').addEventListener('click', function() {
                const fileInput = document.getElementById('backupFile');
                if (fileInput.files.length === 0) {
                    alert('لطفاً یک فایل پشتیبان انتخاب کنید!');
                    return;
                }
                
                const file = fileInput.files[0];
                const reader = new FileReader();
                
                reader.onload = function(e) {
                    try {
                        const backupData = JSON.parse(e.target.result);
                        
                        if (backupData.courses && backupData.adminData) {
                            // بازنشانی دادهها
                            Object.keys(courses).forEach(key => delete courses[key]);
                            Object.assign(courses, backupData.courses);
                            
                            adminData = backupData.adminData;
                            
                            // بهروزرسانی رابط کاربری
                            loadCoursesTable();
                            loadStudentsTable();
                            loadAdminsTable();
                            updateAdminStats();
                            saveAdminData();
                            
                            alert('دادهها با موفقیت بازیابی شدند!');
                        } else {
                            alert('فایل پشتیبان معتبر نیست!');
                        }
                    } catch (error) {
                        alert('خطا در خواندن فایل پشتیبان!');
                    }
                };
                
                reader.readAsText(file);
            });
            
            // مقداردهی اولیه ظرفیتها
            for (const courseId in courses) {
                document.getElementById(`capacity-${courseId}`).textContent = `${courses[courseId].capacity} نفر`;
            }
        });

        // باز کردن مودال ثبت نام
        function openModal(courseName, courseId) {
            document.getElementById('modal-course-title').textContent = `ثبت نام در ${courseName}`;
            document.getElementById('course-id').value = courseId;
            document.getElementById('registration-modal').style.display = 'flex';
            document.getElementById('success-message').style.display = 'none';
            document.getElementById('registration-form').reset();
        }
        
        // بستن مودال
        function closeModal() {
            document.getElementById('registration-modal').style.display = 'none';
        }
        
        // ثبت نام در درس
        document.getElementById('registration-form').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const courseId = document.getElementById('course-id').value;
            const name = document.getElementById('student-name').value;
            const email = document.getElementById('student-email').value;
            
            // بررسی ظرفیت
            if (courses[courseId].students.length >= courses[courseId].capacity) {
                alert('ظرفیت این درس تکمیل شده است.');
                closeModal();
                return;
            }
            
            // افزودن دانشجو به لیست
            courses[courseId].students.push({ name, email });
            
            // افزودن دانشجو به دادههای مدیریتی
            const studentData = {
                name,
                email,
                course: courses[courseId].name,
                registrationDate: new Date().toLocaleDateString('fa-IR')
            };
            
            // بررسی وجود دانشجو در لیست کلی
            const existingStudent = adminData.students.find(s => s.email === email);
            if (existingStudent) {
                // اگر دانشجو وجود دارد، دوره را به لیست دورههایش اضافه کنید
                if (!existingStudent.courses) existingStudent.courses = [];
                if (!existingStudent.courses.includes(courses[courseId].name)) {
                    existingStudent.courses.push(courses[courseId].name);
                }
            } else {
                // اگر دانشجو جدید است، به لیست اضافه کنید
                studentData.courses = [courses[courseId].name];
                adminData.students.push(studentData);
            }
            
            // ذخیره دادهها
            saveAdminData();
            
            // بهروزرسانی ظرفیت
            const remainingCapacity = courses[courseId].capacity - courses[courseId].students.length;
            document.getElementById(`capacity-${courseId}`).textContent = `${remainingCapacity} نفر`;
            
            // بهروزرسانی لیست دانشجویان
            updateStudentsList(courseId);
            
            // نمایش لینک کلاس آنلاین
            document.getElementById(`class-link-${courseId}`).style.display = 'block';
            
            // نمایش پیام موفقیت
            document.getElementById('success-message').style.display = 'block';
            
            // غیرفعال کردن دکمه اگر ظرفیت پر شده
            if (remainingCapacity === 0) {
                const buttons = document.querySelectorAll(`button[onclick="openModal('${courses[courseId].name}', ${courseId})"]`);
                buttons.forEach(btn => {
                    btn.disabled = true;
                    btn.textContent = 'ظرفیت تکمیل شده';
                });
            }
            
            // پاک کردن فرم بعد از 2 ثانیه و بستن مودال
            setTimeout(() => {
                closeModal();
            }, 2000);
        });
        
        // بهروزرسانی لیست دانشجویان
        function updateStudentsList(courseId) {
            const studentsList = document.getElementById(`students-list-${courseId}`);
            studentsList.innerHTML = '';
            
            courses[courseId].students.forEach(student => {
                const studentItem = document.createElement('div');
                studentItem.className = 'student-item';
                studentItem.innerHTML = `
                    <span class="student-name">${student.name}</span>
                    <span class="student-email">${student.email}</span>
                `;
                studentsList.appendChild(studentItem);
            });
        }
        
        // بستن مودال با کلیک خارج از آن
        window.addEventListener('click', function(e) {
            const modal = document.getElementById('registration-modal');
            if (e.target === modal) {
                closeModal();
            }
            
            const adminModal = document.getElementById('adminLoginModal');
            if (e.target === adminModal) {
                adminModal.style.display = 'none';
            }
        });
# 🧠 Frontend Field Guide

### The Senior Mindset — Build it Right, Not Twice

---

# PART 1 — الترتيب الصح لبناء أي Feature

> **Logic أول — دايمًا.**
> لو بنيت UI الأول هتبني على افتراضات غلط. البيانات مش هتكون بالشكل اللي توقعته، والـ states هتبقى أكتر، والـ component هيتغير شكله. بتعمل شغل مرتين.

---

## الترتيب الصح لأي Feature

```
1. Data Shape
2. API / State
3. Logic
4. UI Shell
5. UI States
6. Polish
```

---

## ① Data Shape — أول حاجة دايمًا

**إيه معناها؟**
قبل ما تكتب أي كود، افهم شكل الـ data اللي هتشتغل بيها.

**إزاي تعملها؟**

- اقرأ الـ API docs وشوف شكل الـ response
- اعمل TypeScript interfaces
- حدد إيه اللي هتعرضه وإيه اللي مش محتاجه

**مثال:**

```typescript
// ❌ غلط — بتكتب UI من غير ما تعرف شكل الـ data
<div>{project.name}</div>

// ✅ صح — عارف الـ shape الأول
interface Project {
  id: string
  name: string
  status: 'active' | 'archived' | 'completed'
  ownerId: string
  memberCount: number
  createdAt: string
}
```

**ليه مهم؟**

- لو الـ data جت بشكل تاني هتعيد كتابة الـ UI كلها
- الـ TypeScript هيحميك من أخطاء كتير جداً
- بتفهم الـ business logic قبل ما تبدأ

---

## ② API + State Layer

**إيه معناها؟**
اعمل الـ API call واختبرها الأول قبل ما تعمل أي UI.

**الخطوات:**

1. اعمل الـ API function (Axios / fetch)
2. حدد إيه اللي هيتخزن في **Server State** (TanStack Query)
3. حدد إيه اللي هيتخزن في **Global State** (Redux / Zustand)
4. حدد إيه اللي هيتخزن في **Local State** (useState)

**قاعدة تقسيم الـ State:**

```
Server State   → TanStack Query  (projects, tasks, users من الـ API)
Global State   → Redux/Zustand   (auth user, theme, sidebar open/close)
Local State    → useState        (modal open, form input, dropdown)
```

**مثال:**

```typescript
// اختبر الـ API الأول في console قبل أي UI
const { data, isLoading, error } = useQuery({
  queryKey: ["projects"],
  queryFn: () => projectsApi.getAll(),
});

console.log(data); // شوف شكل الـ response الحقيقي
```

---

## ③ Logic / Business Rules

**إيه معناها؟**
الـ logic اللي بتحكم الـ behavior — مش الـ UI.

**أمثلة:**

```typescript
// Filtering
const activeProjects = projects.filter((p) => p.status === "active");

// Sorting
const sorted = [...projects].sort(
  (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
);

// Derived State
const isOwner = project.ownerId === currentUser.id;
const canDelete = isOwner || currentUser.role === "admin";
const canEdit = canDelete || project.members.includes(currentUser.id);

// Validation
const isFormValid = name.trim().length > 0 && selectedMembers.length > 0;
```

**ليه الأول؟**

- لو عملت الـ UI الأول، الـ logic هتتأثر بشكل الـ component
- الـ logic المفصولة أسهل في الـ testing والـ reuse

---

## ④ UI Shell — بدون Style

**إيه معناها؟**
ابني الـ JSX الهيكل بس — من غير Tailwind classes من غير تنسيق.

**الهدف:**

- تأكد إن الـ data بتظهر صح
- تأكد إن الـ handlers شغالة
- تأكد إن الـ routing صح

**مثال:**

```tsx
// ④ UI Shell — مش مهم يبقى حلو
function ProjectCard({ project }: { project: Project }) {
  return (
    <div>
      <h2>{project.name}</h2>
      <span>{project.status}</span>
      <span>{project.memberCount} members</span>
      <button onClick={() => handleDelete(project.id)}>Delete</button>
    </div>
  );
}
```

---

## ⑤ UI States — الـ 4 States الأساسية

**دي أهم خطوة — ومعظم الناس بتتجاهلها.**

كل component عنده 4 states لازم تعملهم **قبل** الـ polish:

```tsx
function ProjectsList() {
  const { data, isLoading, error, refetch } = useQuery(...)

  // 1. Loading
  if (isLoading) return <ProjectsSkeleton />

  // 2. Error
  if (error) return <ErrorMessage message="Failed to load projects" onRetry={refetch} />

  // 3. Empty
  if (data.length === 0) return <EmptyState message="No projects yet" action={<CreateProjectButton />} />

  // 4. Success
  return (
    <div>
      {data.map(project => <ProjectCard key={project.id} project={project} />)}
    </div>
  )
}
```

---

## ⑥ Polish — آخر حاجة

**بس بعد ما كل حاجة تانية شغالة:**

- Tailwind classes والـ design
- Animations و transitions
- Responsive (mobile/tablet/desktop)
- Hover states وـ focus styles
- Dark mode

**ليه آخر حاجة؟**

- لو عملته الأول وتغير شكل الـ component هتعمله تاني
- الـ polish مش بيأثر على الـ functionality
- بيوفر وقت كتير

---

## ترتيب Features في المشروع

```
Core Flow → Auth → Real Data → Edge Cases → UX
```

| الأولوية | الـ Feature               | السبب                        |
| -------- | ------------------------- | ---------------------------- |
| 1        | الـ Core User Journey     | كل حاجة تانية بتخدمها        |
| 2        | Auth + Route Protection   | بدونها مفيش معنى لأي feature |
| 3        | Real API Integration      | بيكشف المشاكل بدري           |
| 4        | Error + Loading States    | ضروري قبل ما حد يشوف المشروع |
| 5        | Empty States + Validation | تجربة مستخدم حقيقية          |
| 6        | Performance (memo, lazy)  | بس لو في مشكلة فعلية         |
| 7        | Animations + Polish       | آخر حاجة دايمًا              |

---

## مثال عملي — Feature كاملة (Projects List)

```
اليوم 1:
  ✅ Project interface في TypeScript
  ✅ API function (getProjects)
  ✅ useQuery hook واختبار الـ response في console

اليوم 2:
  ✅ Filter logic (by status, by owner)
  ✅ Sort logic (by date, by name)
  ✅ Delete handler + optimistic update

اليوم 3:
  ✅ UI Shell (JSX بدون style)
  ✅ Loading skeleton
  ✅ Error state
  ✅ Empty state

اليوم 4:
  ✅ Tailwind styling
  ✅ Responsive
  ✅ Animations
  ✅ Final polish
```

---

## القاعدة الذهبية

> **"Make it work → Make it right → Make it pretty"**

| المرحلة        | التركيز                                          |
| -------------- | ------------------------------------------------ |
| Make it work   | الـ data بتظهر صح، الـ handlers شغالة            |
| Make it right  | الـ edge cases، الـ error handling، الـ types صح |
| Make it pretty | الـ design، الـ animations، الـ polish           |

---

## الأخطاء الشائعة عند الـ Junior

| الخطأ                                 | الصح                                     |
| ------------------------------------- | ---------------------------------------- |
| بيعمل UI قبل ما يفهم الـ data         | يقرأ الـ API docs ويعمل interfaces الأول |
| بيـ style قبل ما يتأكد الـ logic شغال | يأكد الـ functionality الأول             |
| بينسى الـ Loading/Error/Empty states  | بيعملهم قبل الـ polish                   |
| بيحط كل الـ state في Redux            | بيفرق بين server/global/local state      |
| بيبني كل الـ features دفعة واحدة      | بيخلص feature كاملة وبعدين يروح للتانية  |

---

---

# PART 2 — كل الـ UI Patterns وحالاتها

> كل feature اللي تفكر فيها "ساعتين" — افتح القائمة دي وحط عليها.
> هتلاقي إنها فعلاً يومين.

---

## 📋 List / Table

**الحالات:**

```
→ Loading (skeleton)
→ Error (fetch failed)
→ Empty (no data yet)
→ Empty after filter (no results)
→ Success (data shown)
→ Pagination / Infinite scroll
→ Search
→ Filter
→ Sort (asc/desc)
→ Select single row
→ Select all rows
→ Bulk delete
→ Bulk action (assign, move...)
→ Row click → navigate
→ Optimistic delete
→ Refetch on focus
```

**مثال كود:**

```tsx
function TasksTable() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "done">("all");
  const { data, isLoading, error, refetch } = useQuery(["tasks"], fetchTasks);

  // Loading
  if (isLoading) return <TableSkeleton rows={5} />;

  // Error
  if (error)
    return <ErrorState message="Couldn't load tasks" onRetry={refetch} />;

  // Filter + Search logic
  const filtered = data
    .filter((t) => filter === "all" || t.status === filter)
    .filter((t) => t.title.toLowerCase().includes(search.toLowerCase()));

  // Empty — no data at all
  if (data.length === 0)
    return (
      <EmptyState title="No tasks yet" description="Create your first task" />
    );

  // Empty — after filter/search
  if (filtered.length === 0)
    return (
      <EmptyState
        title="No results"
        description="Try a different search or filter"
      />
    );

  // Success
  return (
    <div>
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search..."
      />
      {filtered.map((task) => (
        <TaskRow key={task.id} task={task} />
      ))}
    </div>
  );
}
```

---

## 📝 Form (Create / Edit)

**الحالات:**

```
→ Initial empty state
→ Pre-filled (edit mode)
→ Field validation (per field)
→ Form-level validation
→ Submitting state (disable button)
→ Success → redirect or toast
→ Error from API (email taken, etc.)
→ Unsaved changes warning (leave page?)
→ Reset form
→ Auto-save (draft)
```

**مثال كود:**

```tsx
function ProjectForm({ project }: { project?: Project }) {
  const isEditMode = !!project;
  const [name, setName] = useState(project?.name ?? "");
  const [isDirty, setIsDirty] = useState(false);
  const { mutate, isPending } = useMutation({ mutationFn: saveProject });

  // Unsaved changes warning
  useEffect(() => {
    const handler = (e: BeforeUnloadEvent) => {
      if (isDirty) e.preventDefault();
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [isDirty]);

  const handleSubmit = () => {
    if (!name.trim()) return; // Field validation

    mutate(
      { name },
      {
        onSuccess: () => {
          toast.success(isEditMode ? "Project updated!" : "Project created!");
          navigate("/projects");
        },
        onError: (err) => {
          toast.error(err.message); // API error (e.g. name already taken)
        },
      },
    );
  };

  return (
    <div>
      <input
        value={name}
        onChange={(e) => {
          setName(e.target.value);
          setIsDirty(true);
        }}
        placeholder="Project name"
      />
      {!name.trim() && <span className="text-red-500">Name is required</span>}

      <button onClick={handleSubmit} disabled={isPending || !name.trim()}>
        {isPending ? "Saving..." : isEditMode ? "Update" : "Create"}
      </button>
    </div>
  );
}
```

---

## 🔐 Auth

**الحالات:**

```
→ Login form
→ Register form
→ Loading on submit
→ Wrong credentials error
→ Network error
→ Token expired → redirect to login
→ Token refresh (silent)
→ Remember me
→ Forgot password
→ Reset password
→ Redirect after login (back to intended page)
→ Already logged in → redirect away from /login
```

**مثال كود:**

```tsx
// ProtectedRoute — يحمي الصفحات
function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) return <FullPageSpinner />;

  if (!user) {
    // احفظ الـ page اللي كان رايح عليها
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
}

// في صفحة الـ Login — رجعه للصفحة اللي كان رايح عليها
function LoginPage() {
  const location = useLocation();
  const from = location.state?.from?.pathname ?? "/dashboard";

  const handleLogin = async () => {
    await login(email, password);
    navigate(from, { replace: true }); // ← رجعه للصفحة الأصلية
  };
}
```

---

## 📄 Detail Page (Single Item)

**الحالات:**

```
→ Loading
→ Not found (404)
→ Unauthorized (403)
→ Success
→ Edit inline / Edit mode
→ Delete from detail page
→ Related data loading (tabs, sections)
→ Breadcrumb navigation
```

**مثال كود:**

```tsx
function ProjectDetailPage() {
  const { id } = useParams();
  const { data, isLoading, error } = useQuery(["project", id], () =>
    fetchProject(id!),
  );

  if (isLoading) return <DetailSkeleton />;

  // Error handling by status
  if (error?.status === 404) return <NotFoundPage />;
  if (error?.status === 403) return <UnauthorizedPage />;
  if (error) return <ErrorState onRetry={refetch} />;

  return (
    <div>
      {/* Breadcrumb */}
      <Breadcrumb items={["Projects", data.name]} />

      {/* Main content */}
      <h1>{data.name}</h1>

      {/* Related data in tabs */}
      <Tabs>
        <Tab label="Tasks">
          <TasksList projectId={id} />
        </Tab>
        <Tab label="Members">
          <MembersList projectId={id} />
        </Tab>
        <Tab label="Activity">
          <ActivityLog projectId={id} />
        </Tab>
      </Tabs>
    </div>
  );
}
```

---

## 🗑️ Delete / Destructive Action

**الحالات:**

```
→ Confirmation modal
→ Deleting state (loading)
→ Success → remove from list (optimistic)
→ Error → restore item
→ Undo (toast with timer)
→ Bulk delete confirmation
→ Cascade warning ("this will delete X tasks too")
```

**مثال كود:**

```tsx
function DeleteProjectButton({ project }: { project: Project }) {
  const queryClient = useQueryClient();
  const { mutate, isPending } = useMutation({ mutationFn: deleteProject });

  const handleDelete = () => {
    // Optimistic update — شيله من الـ list فوراً
    queryClient.setQueryData(["projects"], (old: Project[]) =>
      old.filter((p) => p.id !== project.id),
    );

    mutate(project.id, {
      onError: () => {
        // لو فشل — رجعه
        queryClient.invalidateQueries(["projects"]);
        toast.error("Failed to delete project");
      },
      onSuccess: () => {
        toast.success("Project deleted", {
          action: { label: "Undo", onClick: () => restoreProject(project) },
        });
      },
    });
  };

  return (
    <ConfirmDialog
      title="Delete Project?"
      description={`This will also delete ${project.taskCount} tasks. This can't be undone.`}
      onConfirm={handleDelete}
      loading={isPending}
    >
      <button>Delete</button>
    </ConfirmDialog>
  );
}
```

---

## 🔍 Search

**الحالات:**

```
→ Idle (no input)
→ Typing (debounce)
→ Loading results
→ Results found
→ No results
→ Error
→ Clear search
→ Search history / suggestions
→ Search scope (local vs API)
```

**مثال كود:**

```tsx
function SearchBar() {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 400); // مش بتكال الـ API مع كل حرف

  const { data, isLoading, error } = useQuery(
    ["search", debouncedQuery],
    () => searchApi(debouncedQuery),
    { enabled: debouncedQuery.length > 1 }, // ابدأ بس لو في query
  );

  return (
    <div>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search projects..."
      />

      {/* Clear button */}
      {query && <button onClick={() => setQuery("")}>✕</button>}

      {/* States */}
      {isLoading && <Spinner />}
      {error && <p>Search failed</p>}
      {data?.length === 0 && <p>No results for "{query}"</p>}
      {data?.map((item) => (
        <SearchResult key={item.id} item={item} />
      ))}
    </div>
  );
}
```

---

## 📁 File Upload

**الحالات:**

```
→ Idle (drop zone)
→ Dragging over
→ Uploading (progress bar)
→ Success (preview)
→ Error (too large, wrong type)
→ Multiple files
→ Remove uploaded file
→ Max files limit reached
```

**مثال كود:**

```tsx
function FileUpload() {
  const [isDragging, setIsDragging] = useState(false);
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const MAX_FILES = 5;
  const MAX_SIZE_MB = 10;

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const dropped = Array.from(e.dataTransfer.files);

    // Validate
    if (files.length + dropped.length > MAX_FILES) {
      toast.error(`Max ${MAX_FILES} files allowed`);
      return;
    }

    dropped.forEach((file) => {
      if (file.size > MAX_SIZE_MB * 1024 * 1024) {
        toast.error(`${file.name} is too large (max ${MAX_SIZE_MB}MB)`);
        return;
      }
      uploadFile(file); // ابدأ الـ upload
    });
  };

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      className={isDragging ? "border-blue-500 bg-blue-50" : "border-gray-300"}
    >
      {files.length >= MAX_FILES ? (
        <p>Max files reached</p>
      ) : (
        <p>Drop files here or click to upload</p>
      )}

      {files.map((file) => (
        <FilePreview
          key={file.id}
          file={file}
          onRemove={() => removeFile(file.id)}
        />
      ))}
    </div>
  );
}
```

---

## 🔔 Notifications / Toast

**الحالات:**

```
→ Success
→ Error
→ Warning
→ Info
→ Auto dismiss
→ Manual dismiss
→ Action inside toast (Undo)
→ Queue (multiple toasts)
→ Persistent (don't auto-dismiss)
```

**مثال كود:**

```tsx
// Success
toast.success("Project created!");

// Error
toast.error("Something went wrong. Please try again.");

// With undo action
toast.success("Task deleted", {
  duration: 5000,
  action: {
    label: "Undo",
    onClick: () => restoreTask(taskId),
  },
});

// Persistent (مش بيتشال لوحده)
toast.warning("Your session expires in 5 minutes", {
  duration: Infinity,
  dismissible: true,
});
```

---

## 🪟 Modal / Dialog

**الحالات:**

```
→ Closed
→ Opening animation
→ Open
→ Loading inside modal
→ Error inside modal
→ Confirm / Cancel
→ Close on backdrop click
→ Close on Escape key
→ Prevent close while submitting
→ Nested modals
```

**مثال كود:**

```tsx
function CreateTaskModal({ open, onClose }: ModalProps) {
  const [name, setName] = useState("");
  const { mutate, isPending } = useMutation({ mutationFn: createTask });

  const handleClose = () => {
    if (isPending) return; // ← منع الإغلاق وانا بـ submit
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent
        onEscapeKeyDown={handleClose} // Escape key
        onInteractOutside={handleClose} // Backdrop click
      >
        <DialogHeader>Create Task</DialogHeader>

        <input value={name} onChange={(e) => setName(e.target.value)} />

        <DialogFooter>
          <button onClick={handleClose} disabled={isPending}>
            Cancel
          </button>
          <button
            onClick={() => mutate({ name }, { onSuccess: onClose })}
            disabled={isPending || !name.trim()}
          >
            {isPending ? "Creating..." : "Create"}
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
```

---

## 🛡️ Permissions / Roles

**الحالات:**

```
→ Show UI element (admin only)
→ Hide UI element (no permission)
→ Disabled button (no permission)
→ Tooltip on disabled ("you don't have access")
→ Full page block (403)
→ Redirect unauthorized user
→ Different UI per role
```

**مثال كود:**

```tsx
// Hook مركزي للـ permissions
function usePermissions() {
  const { user } = useAuth();
  return {
    canDelete: user.role === "admin" || user.role === "owner",
    canEdit: ["admin", "owner", "member"].includes(user.role),
    canView: true,
    isAdmin: user.role === "admin",
  };
}

// في الـ component
function ProjectActions({ project }: { project: Project }) {
  const { canDelete, canEdit } = usePermissions();

  return (
    <div>
      {/* مخفي كلياً لو مش عنده permission */}
      {canEdit && <EditButton />}

      {/* Disabled مع tooltip */}
      <Tooltip content={!canDelete ? "You don't have permission" : undefined}>
        <button disabled={!canDelete} onClick={handleDelete}>
          Delete
        </button>
      </Tooltip>
    </div>
  );
}
```

---

## 📊 Dashboard / Charts

**الحالات:**

```
→ Loading skeleton
→ Error
→ No data yet (new account)
→ Data loaded
→ Date range filter
→ Responsive (mobile chart vs desktop)
→ Tooltip on hover
→ Export data
```

**مثال كود:**

```tsx
function ProjectsChart() {
  const [range, setRange] = useState<"7d" | "30d" | "90d">("30d");
  const { data, isLoading, error } = useQuery(["chart", range], () =>
    fetchChartData(range),
  );

  if (isLoading) return <ChartSkeleton />;
  if (error) return <ErrorState />;

  // New account — مفيش data خالص
  if (data.every((d) => d.value === 0))
    return (
      <EmptyState
        title="No activity yet"
        description="Data will appear once you start creating projects"
      />
    );

  return (
    <div>
      {/* Date range filter */}
      <div>
        {(["7d", "30d", "90d"] as const).map((r) => (
          <button
            key={r}
            onClick={() => setRange(r)}
            className={range === r ? "active" : ""}
          >
            {r}
          </button>
        ))}
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <Tooltip />
          <Line dataKey="value" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
```

---

## 🌐 Global / App Level

**الحالات:**

```
→ First load (splash / init)
→ Internet offline
→ Internet back online → refetch
→ Session expired mid-session
→ Maintenance mode
→ Feature flags (show/hide features)
→ Dark / Light mode
→ Language / i18n
→ Route not found (404 page)
→ Unexpected crash (Error Boundary)
```

**مثال كود:**

```tsx
// Internet offline detection
function OfflineBanner() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const goOnline = () => {
      setIsOnline(true);
      queryClient.refetchQueries();
    };
    const goOffline = () => setIsOnline(false);

    window.addEventListener("online", goOnline);
    window.addEventListener("offline", goOffline);
    return () => {
      window.removeEventListener("online", goOnline);
      window.removeEventListener("offline", goOffline);
    };
  }, []);

  if (isOnline) return null;
  return (
    <div className="bg-red-500 text-white text-center p-2">You're offline</div>
  );
}

// Error Boundary — يمسك الـ crashes
class ErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError)
      return <CrashPage onReset={() => this.setState({ hasError: false })} />;
    return this.props.children;
  }
}

// Session expired — axios interceptor
axiosInstance.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      store.dispatch(logout());
      navigate("/login");
    }
    return Promise.reject(err);
  },
);
```

---

## ملخص سريع

| Pattern      | أصعب State فيه                         |
| ------------ | -------------------------------------- |
| List / Table | Empty after filter + Optimistic delete |
| Form         | Unsaved changes + API errors           |
| Auth         | Token refresh + Redirect after login   |
| Detail Page  | 404 vs 403 vs Network error            |
| Delete       | Optimistic update + Undo               |
| Search       | Debounce + Empty after search          |
| File Upload  | Validation + Progress                  |
| Modal        | Prevent close while submitting         |
| Permissions  | Disabled + hidden vs redirect          |
| Dashboard    | No data (new user) vs Error            |
| Global       | Session expired mid-session            |

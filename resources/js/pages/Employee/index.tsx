import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm, router } from '@inertiajs/react';
import { Button } from "@/components/ui/button";
import { can } from "@/lib/can";
import EmployeeController from "@/actions/App/Http/Controllers/EmployeeController";
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    Alert,
    AlertDescription,
    AlertTitle,
} from "@/components/ui/alert"
import {
    Download,
    Loader2,
    Upload,
    BriefcaseBusiness,
    Plus,
    Users,
    FileSpreadsheet,
    AlertCircle,
    CheckCircle2,
    X,
    FileIcon,
} from 'lucide-react';
import { toast } from "sonner"
import { useEffect, useState, useRef, ChangeEvent } from 'react';
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Card, CardContent } from "@/components/ui/card";

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Employees',
        href: '/employee',
    },
];

export default function Index({ employees, flash, importErrors, importSuccess, importMessage }: any) {
    const [showUpload, setShowUpload] = useState(false);
    const [isUploading, setIsUploading] = useState(false);
    const [isExporting, setIsExporting] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [fileErrors, setFileErrors] = useState<string[]>([]);
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const { delete: destroy } = useForm();

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this employee?')) {
            destroy(EmployeeController.destroy(id));
        }
    }

    useEffect(() => {
        if (flash.message.success) {
            toast.success(flash.message.success)
        }
    }, [flash]);

    const handleExport = async () => {
        try {
            setIsExporting(true);

            // Create a hidden link element to trigger the download
            const link = document.createElement('a');
            link.href = '/excel/export';
            link.download = 'employees.xlsx';
            link.style.display = 'none';
            document.body.appendChild(link);

            // Add query parameter to prevent caching issues
            link.href = '/excel/export?_=' + Date.now();

            // Trigger the download
            link.click();

            // Clean up
            document.body.removeChild(link);

            // Wait a bit before resetting the loading state
            setTimeout(() => {
                setIsExporting(false);
                toast.success('Export started successfully');
            }, 1000);

        } catch (error) {
            toast.error('Failed to export employees');
            setIsExporting(false);
        }
    };

     // File validation function
        const validateFile = (file: File): boolean => {
            const errors: string[] = [];
    
            // Check file type
            const validTypes = [
                'application/vnd.ms-excel',
                'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
                'text/csv',
                'application/vnd.oasis.opendocument.spreadsheet'
            ];
    
            const validExtensions = ['.xlsx', '.xls', '.csv', '.ods'];
            const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();
    
            if (!validTypes.includes(file.type) && !validExtensions.includes(fileExtension || '')) {
                errors.push('File must be an Excel file (.xlsx, .xls, .csv, .ods)');
            }
    
            // Check file size (10MB max)
            if (file.size > 10 * 1024 * 1024) {
                errors.push('File size must be less than 10MB');
            }
    
            setFileErrors(errors);
            return errors.length === 0;
        };
    
        // Handle file selection
        const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
            const file = e.target.files?.[0];
            if (file) {
                if (validateFile(file)) {
                    setSelectedFile(file);
                    setFileErrors([]);
                }
            }
        };
    
        // Drag and drop handlers
        const handleDragOver = (e: React.DragEvent) => {
            e.preventDefault();
            setIsDragging(true);
        };
    
        const handleDragLeave = (e: React.DragEvent) => {
            e.preventDefault();
            setIsDragging(false);
        };
    
        const handleDrop = (e: React.DragEvent) => {
            e.preventDefault();
            setIsDragging(false);
    
            const file = e.dataTransfer.files?.[0];
            if (file) {
                if (validateFile(file)) {
                    setSelectedFile(file);
                    setFileErrors([]);
                }
            }
        };
    
        // Handle file upload
       const handleUpload = async () => {
        if (!selectedFile) {
            toast.error('Please select a file first');
            return;
        }
    
        setIsUploading(true);
        setUploadProgress(0);
    
        try {
            const formData = new FormData();
            formData.append('file', selectedFile);
    
            // Simulate progress for better UX
            const progressInterval = setInterval(() => {
                setUploadProgress(prev => {
                    if (prev >= 90) {
                        clearInterval(progressInterval);
                        return prev;
                    }
                    return prev + 10;
                });
            }, 200);
    
            await router.post('/users/import', formData, {
                onProgress: (progress) => {
                    if (progress) {
                        setUploadProgress(progress.percentage || 0);
                    }
                },
                onSuccess: (page) => {
                    clearInterval(progressInterval);
                    setUploadProgress(100);
    
                    // Check if there are any import errors in the response
                    const hasErrors = page.props.importErrors && 
                                     Object.keys(page.props.importErrors).length > 0;
                    
                    if (!hasErrors) {
                        toast.success('Users imported successfully!');
                    } else {
                        toast.warning('Import completed with some errors');
                    }
    
                    // Close upload section after delay
                    setTimeout(() => {
                        setShowUpload(false);
                        setSelectedFile(null);
                        setFileErrors([]);
                        setUploadProgress(0);
                        
                        // if (fileInputRef.current) {
                        //     fileInputRef.current.value = '';
                        // }
                    }, 1500);
                },
                onError: (errors) => {
                    clearInterval(progressInterval);
                    const errorMessage = errors.file || errors.message || 'Upload failed';
                    toast.error(errorMessage);
                },
                onFinish: () => {
                    setIsUploading(false);
                    setUploadProgress(0);
                },
            });
        } catch (error) {
            toast.error('An error occurred during upload');
            setIsUploading(false);
            setUploadProgress(0);
        }
    };
    
        // Remove selected file
        const removeFile = () => {
            setSelectedFile(null);
            setFileErrors([]);
            setUploadProgress(0);
            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }
        };
    
        // Format date helper
        const formatDate = (dateString: string) => {
            return new Date(dateString).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
            });
        };
    
        // Get user initials for avatar
        const getInitials = (name: string) => {
            return name
                .split(' ')
                .map(part => part[0])
                .join('')
                .toUpperCase()
                .slice(0, 2);
        };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Employee" />
            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                {/* Header Section */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <div className="rounded-lg bg-primary/10 p-2">
                            <BriefcaseBusiness className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold tracking-tight">Employees</h1>
                            <p className="text-muted-foreground">
                                Manage your employees and export data
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <Link href={EmployeeController.create()}>
                            <Button className="gap-2">
                                <Plus className="h-4 w-4" />
                                Create Employee
                            </Button>
                        </Link>

                        {/* Export Button */}
                        <Button
                            variant="outline"
                            onClick={handleExport}
                            disabled={isExporting}
                            className="gap-2 min-w-[130px] transition-all duration-200 hover:bg-primary hover:text-primary-foreground"
                        >
                            {isExporting ? (
                                <>
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                    Exporting...
                                </>
                            ) : (
                                <>
                                    <Download className="h-4 w-4" />
                                    <span>Export</span>
                                </>
                            )}
                        </Button>

                        {/* Import Button */}
                        <Button
                            onClick={() => setShowUpload(!showUpload)}
                            className="gap-2"
                        >
                            <Upload className="h-4 w-4" />
                            Import Employees
                        </Button>
                    </div>
                </div>

                {/* Import Status Messages */}
                {importSuccess && importMessage && (
                    <div className="rounded-lg border border-green-200 bg-green-50 p-4">
                        <div className="flex items-center gap-2">
                            <CheckCircle2 className="h-5 w-5 text-green-600" />
                            <p className="text-green-800 font-medium">{importMessage}</p>
                        </div>
                    </div>
                )}

                {importErrors && Object.keys(importErrors).length > 0 && (
                    <div className="rounded-lg border border-red-200 bg-red-50 p-4">
                        <div className="flex items-center gap-2 mb-3">
                            <AlertCircle className="h-5 w-5 text-red-600" />
                            <p className="text-red-800 font-medium">Import completed with errors</p>
                        </div>
                        <div className="space-y-2">
                            {Object.entries(importErrors).map(([row, errors]) => (
                                <div key={row} className="text-sm text-red-700">
                                    <span className="font-medium">Row {row}:</span> {errors.join(', ')}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* File Upload Section */}
                {showUpload && (
                    <div className="rounded-xl border bg-card p-6 shadow-sm">
                        <div className="mb-6">
                            <div className="flex items-center gap-3 mb-2">
                                <FileSpreadsheet className="h-5 w-5 text-primary" />
                                <h2 className="text-lg font-semibold">Import Employees</h2>
                            </div>
                            <p className="text-sm text-muted-foreground">
                                Upload an Excel file (.xlsx, .xls, .csv, .ods) containing employee data.
                            </p>
                        </div>

                        {/* Upload Area */}
                        <div className="space-y-4">
                            <Card className={`border-2 ${isDragging ? 'border-primary border-dashed' : ''}`}>
                                <CardContent className="p-6">
                                    <input
                                        type="file"
                                        ref={fileInputRef}
                                        onChange={handleFileChange}
                                        accept=".xlsx,.xls,.csv,.ods,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel,text/csv"
                                        className="hidden"
                                        id="file-upload"
                                    />

                                    <label
                                        htmlFor="file-upload"
                                        className="cursor-pointer"
                                        onDragOver={handleDragOver}
                                        onDragLeave={handleDragLeave}
                                        onDrop={handleDrop}
                                    >
                                        <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/25 p-8 transition-colors hover:border-primary hover:bg-muted/50">
                                            <Upload className="mb-4 h-12 w-12 text-muted-foreground" />
                                            <div className="text-center">
                                                <p className="font-medium">
                                                    {selectedFile ? selectedFile.name : 'Drag & drop your file here'}
                                                </p>
                                                <p className="mt-2 text-sm text-muted-foreground">
                                                    or click to browse
                                                </p>
                                                <p className="mt-1 text-xs text-muted-foreground">
                                                    Supports: .xlsx, .xls, .csv, .ods (Max 10MB)
                                                </p>
                                            </div>
                                        </div>
                                    </label>
                                </CardContent>
                            </Card>

                            {/* Selected File */}
                            {selectedFile && (
                                <Card>
                                    <CardContent className="p-4">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <div className="rounded-lg bg-primary/10 p-2">
                                                    <FileIcon className="h-5 w-5 text-primary" />
                                                </div>
                                                <div className="flex-1">
                                                    <p className="font-medium truncate">{selectedFile.name}</p>
                                                    <p className="text-sm text-muted-foreground">
                                                        {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                                                    </p>
                                                </div>
                                            </div>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={removeFile}
                                                className="h-8 w-8"
                                            >
                                                <X className="h-4 w-4" />
                                            </Button>
                                        </div>

                                        {/* Upload Progress */}
                                        {uploadProgress > 0 && (
                                            <div className="mt-4 space-y-2">
                                                <div className="flex justify-between text-sm">
                                                    <span>Uploading...</span>
                                                    <span>{uploadProgress}%</span>
                                                </div>
                                                <Progress value={uploadProgress} className="h-2" />
                                            </div>
                                        )}
                                    </CardContent>
                                </Card>
                            )}

                            {/* File Errors */}
                            {fileErrors.length > 0 && (
                                <Card className="border-red-200 bg-red-50">
                                    <CardContent className="p-4">
                                        <div className="flex items-start gap-3">
                                            <AlertCircle className="mt-0.5 h-5 w-5 text-red-600" />
                                            <div className="space-y-1">
                                                {fileErrors.map((error, index) => (
                                                    <p key={index} className="text-sm text-red-700">
                                                        {error}
                                                    </p>
                                                ))}
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            )}

                            {/* Action Buttons */}
                            {selectedFile && fileErrors.length === 0 && uploadProgress === 0 && (
                                <div className="flex justify-end gap-2">
                                    <Button
                                        variant="outline"
                                        onClick={removeFile}
                                    >
                                        Cancel
                                    </Button>
                                    <Button
                                        onClick={handleUpload}
                                        className="gap-2"
                                    >
                                        <Upload className="h-4 w-4" />
                                        Upload File
                                    </Button>
                                </div>
                            )}

                            {uploadProgress > 0 && uploadProgress < 100 && (
                                <Button disabled className="w-full gap-2">
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                    Uploading...
                                </Button>
                            )}

                            {uploadProgress === 100 && (
                                <div className="rounded-lg border border-green-200 bg-green-50 p-4">
                                    <div className="flex items-center gap-3">
                                        <CheckCircle2 className="h-5 w-5 text-green-600" />
                                        <div>
                                            <p className="font-medium text-green-800">Upload Complete!</p>
                                            <p className="text-sm text-green-700">Processing your file...</p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* Main Content */}
                <div className="rounded-xl border bg-card p-6 shadow-sm">
                    <div className="mb-6 flex items-center justify-between">
                        <div>
                            <h2 className="text-lg font-semibold">Employee List</h2>
                            <p className="text-sm text-muted-foreground">
                                Total {employees.length} employees
                            </p>
                        </div>
                        <div className="flex items-center gap-2">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => router.reload()}
                                disabled={isExporting}
                                className="gap-1"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="24"
                                    height="24"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="h-3 w-3"
                                >
                                    <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                                    <path d="M3 3v5h5" />
                                    <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
                                    <path d="M16 16h5v5" />
                                </svg>
                                Refresh
                            </Button>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <Table>
                            <TableCaption>A list of your employees.</TableCaption>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="font-semibold">ID</TableHead>
                                    <TableHead className="font-semibold">Name</TableHead>
                                    <TableHead className="font-semibold">Email</TableHead>
                                    <TableHead className="font-semibold">Department</TableHead>
                                    <TableHead className="font-semibold">Branch or site</TableHead>
                                    <TableHead className="font-semibold">Employee Status</TableHead>
                                    <TableHead className="font-semibold">Contact Number</TableHead>
                                    <TableHead className="font-semibold">Emergency Contact Number</TableHead>
                                    <TableHead className="font-semibold text-right">Action</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {employees.map((employee) => (
                                    <TableRow key={employee.id}>
                                        <TableCell className="font-mono text-sm">{employee.emp_code}</TableCell>
                                        <TableCell className="font-medium">{employee.user.name}</TableCell>
                                        <TableCell className="text-sm">{employee.user.email}</TableCell>
                                        <TableCell>
                                            <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground">
                                                {employee.department.dept_name}
                                            </span>
                                        </TableCell>
                                        <TableCell>
                                            <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-primary/10 text-primary">
                                                {employee.branch.branch_name}
                                            </span>
                                        </TableCell>
                                        <TableCell>
                                            <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${
                                                employee.emp_status === 'active'
                                                    ? 'border-transparent bg-green-100 text-green-800 hover:bg-green-200'
                                                    : employee.emp_status === 'inactive'
                                                    ? 'border-transparent bg-red-100 text-red-800 hover:bg-red-200'
                                                    : 'border-transparent bg-blue-100 text-blue-800 hover:bg-blue-200'
                                            }`}>
                                                {employee.emp_status}
                                            </span>
                                        </TableCell>
                                        <TableCell className="text-sm">{employee.emp_contact_num}</TableCell>
                                        <TableCell className="text-sm">{employee.emp_emergency_contact_num}</TableCell>
                                        <TableCell className="text-right space-x-2">
                                            <Link
                                                href={EmployeeController.edit(employee.id)}
                                                as="button"
                                                className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 px-3"
                                            >
                                                Edit
                                            </Link>
                                            <Button
                                                onClick={() => handleDelete(employee.id)}
                                                variant="destructive"
                                                size="sm"
                                                className="h-9 px-3"
                                            >
                                                Delete
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>

                    {/* Export Status Message */}
                    {isExporting && (
                        <div className="mt-4 rounded-lg border border-blue-200 bg-blue-50 p-4">
                            <div className="flex items-center gap-3">
                                <Loader2 className="h-5 w-5 animate-spin text-blue-600" />
                                <div>
                                    <p className="font-medium text-blue-800">Exporting employee data...</p>
                                    <p className="text-sm text-blue-700">Your download will start automatically</p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
import swal from 'sweetalert2';

export const alertSuccess = async (message: string) => {
    await swal.fire({
        icon: 'success',
        title: 'Success',
        text: message
    });
};

export const alertError = async (message: string) => {
    await swal.fire({
        icon: 'error',
        title: 'Error',
        text: message
    });
}   

export const alertWarning = async (message: string) => {
    await swal.fire({
        icon: 'warning',
        title: 'Warning',
        text: message
    });
}

export const confirmAction = async (message: string): Promise<boolean> => {
    const result = await swal.fire({
        icon: 'warning',
        title: 'Are you sure?',
        text: message,
        showCancelButton: true,
        confirmButtonText: 'Yes',
        cancelButtonText: 'No'
    });
    return result.isConfirmed;
}

export const logoutSuccess = async () => {
    swal.mixin({
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
        didOpen: (toast) => {
            toast.addEventListener('mouseenter', swal.stopTimer);
            toast.addEventListener('mouseleave', swal.resumeTimer);
        }
    }).fire({
        icon: 'success',
        title: 'Logout successful'
    });
}

export const sessionExpired = async () => {
    await swal.fire({
        icon: 'warning',
        title: 'Session Expired',
        text: 'Your session has expired. Please log in again.'
    });
}
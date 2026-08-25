/**
 * AL REHMAN DRY FRUITS
 * Admin Panel JavaScript (admin.js)
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Sidebar Toggle & Backdrop
    const sidebar = document.getElementById('adminSidebar');
    const toggleBtn = document.getElementById('adminSidebarToggle');
    const backdrop = document.getElementById('adminSidebarBackdrop');

    function openSidebar() {
        if (sidebar && backdrop) {
            sidebar.classList.add('show');
            backdrop.classList.add('show');
            document.body.style.overflow = 'hidden';
        }
    }

    function closeSidebar() {
        if (sidebar && backdrop) {
            sidebar.classList.remove('show');
            backdrop.classList.remove('show');
            document.body.style.overflow = '';
        }
    }

    if (toggleBtn) {
        toggleBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (sidebar && sidebar.classList.contains('show')) {
                closeSidebar();
            } else {
                openSidebar();
            }
        });
    }

    if (backdrop) {
        backdrop.addEventListener('click', closeSidebar);
    }

    // 2. Auto dismiss flash alerts
    document.querySelectorAll('.alert-dismissible').forEach(alert => {
        setTimeout(() => {
            const bsAlert = bootstrap.Alert.getOrCreateInstance(alert);
            if (bsAlert) {
                bsAlert.close();
            }
        }, 6000);
    });

    // 3. Dynamic Image Previewer for File Inputs
    document.querySelectorAll('.admin-image-input').forEach(input => {
        input.addEventListener('change', function() {
            const targetPreviewId = this.getAttribute('data-preview-target');
            if (!targetPreviewId) return;
            const previewEl = document.getElementById(targetPreviewId);
            if (!previewEl) return;

            if (this.files && this.files[0]) {
                const file = this.files[0];
                // Check format
                const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
                if (!allowedTypes.includes(file.type)) {
                    alert('Please select a valid image file (JPG, PNG, or WEBP).');
                    this.value = '';
                    return;
                }
                // Check size (max 3MB)
                if (file.size > 3 * 1024 * 1024) {
                    alert('Image size cannot exceed 3MB.');
                    this.value = '';
                    return;
                }

                const reader = new FileReader();
                reader.onload = function(e) {
                    previewEl.src = e.target.result;
                    previewEl.classList.remove('d-none');
                };
                reader.readAsDataURL(file);
            }
        });
    });

    // 4. Safe Delete Confirmation
    document.querySelectorAll('[data-confirm]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const msg = btn.getAttribute('data-confirm') || 'Are you sure you want to perform this deletion?';
            if (!confirm(msg)) {
                e.preventDefault();
            }
        });
    });
});

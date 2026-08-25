/**
 * AL REHMAN DRY FRUITS
 * Front-end Interaction & Utility Scripts
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Auto-dismiss alerts after 5 seconds
    const alerts = document.querySelectorAll('.alert-dismissible');
    alerts.forEach((alert) => {
        setTimeout(() => {
            const bsAlert = bootstrap.Alert.getOrCreateInstance(alert);
            if (bsAlert) {
                bsAlert.close();
            }
        }, 5000);
    });

    // 2. Quantity selector handlers (Product details & Cart)
    document.querySelectorAll('.qty-btn-minus').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const input = btn.closest('.input-group')?.querySelector('.qty-input');
            if (input) {
                let currentVal = parseInt(input.value, 10) || 1;
                const min = parseInt(input.getAttribute('min'), 10) || 1;
                if (currentVal > min) {
                    input.value = currentVal - 1;
                    input.dispatchEvent(new Event('change'));
                }
            }
        });
    });

    document.querySelectorAll('.qty-btn-plus').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const input = btn.closest('.input-group')?.querySelector('.qty-input');
            if (input) {
                let currentVal = parseInt(input.value, 10) || 1;
                const max = parseInt(input.getAttribute('max'), 10) || 999;
                if (currentVal < max) {
                    input.value = currentVal + 1;
                    input.dispatchEvent(new Event('change'));
                }
            }
        });
    });

    // 3. Generic delete / destructive action confirmation
    document.querySelectorAll('[data-confirm]').forEach(el => {
        el.addEventListener('click', (e) => {
            const message = el.getAttribute('data-confirm') || 'Are you sure you want to perform this action?';
            if (!confirm(message)) {
                e.preventDefault();
            }
        });
    });

    // 4. File input previewer
    document.querySelectorAll('.image-file-input').forEach(input => {
        input.addEventListener('change', function() {
            const previewTargetId = this.getAttribute('data-preview-target');
            if (!previewTargetId) return;
            const previewEl = document.getElementById(previewTargetId);
            if (!previewEl) return;

            if (this.files && this.files[0]) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    previewEl.src = e.target.result;
                    previewEl.classList.remove('d-none');
                };
                reader.readAsDataURL(this.files[0]);
            }
        });
    });
});

function selectAmount(amount) {
    document.querySelectorAll('.container').forEach(card => {
        card.classList.remove('selected');
    });
    const clickedCard = event.currentTarget;
    if (clickedCard) {
        clickedCard.classList.add('selected');
    }
    const customAmountInput = document.getElementById('customAmount');
    if (customAmountInput) {
        customAmountInput.value = amount;
        customAmountInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        updateImpactPreview(amount);
    }
}

function updateImpactPreview(amount) {
    const preview = document.getElementById('impactPreview');
    const impactText = document.getElementById('impactText');
    if (!preview || !impactText) return;

    amount = parseFloat(amount);

    if (!amount || amount < 50) {
        preview.classList.remove('visible');
        impactText.innerHTML = '';
        return;
    }

    const programs = [
        {
            name: "Seniors Living at Home",
            total: 2700,
            items: [
                { name: "essential food commodities", cost: 1500, unit: "month" },
                { name: "essential hygiene items",    cost: 300,  unit: "month" },
                { name: "social outings and lunches", cost: 400,  unit: "month" },
                { name: "healthcare support",         cost: 2000, unit: "year"  },
                { name: "clothing and attire",        cost: 4000, unit: "year"  }
            ]
        },
        {
            name: "Seniors in Care Center",
            total: 7400,
            items: [
                { name: "nutritious meals three times a day", cost: 5000, unit: "month" },
                { name: "hygiene supplies",                   cost: 1500, unit: "month" },
                { name: "healthcare support",                 cost: 2500, unit: "year"  },
                { name: "clothing and attire",                cost: 4000, unit: "year"  }
            ]
        },
        {
            name: "Education Support",
            total: 5075,
            items: [
                { name: "school supplies",      cost: 2000, unit: "year"  },
                { name: "private college fees", cost: 2000, unit: "year"  },
                { name: "school fees",          cost: 3000, unit: "year"  },
                { name: "hygiene items",        cost: 200,  unit: "month" },
                { name: "uniforms",             cost: 7500, unit: "year"  }
            ]
        }
    ];

    function timeLabel(pct, unit) {
        if (unit === 'month') {
            const days = Math.round(pct * 30);
            if (days >= 30) {
                const months = Math.floor(days / 30);
                return months + ' month' + (months > 1 ? 's' : '');
            }
            return days + ' day' + (days !== 1 ? 's' : '');
        } else {
            const days = Math.round(pct * 365);
            if (days >= 365) {
                const years = Math.floor(days / 365);
                return years + ' year' + (years > 1 ? 's' : '');
            }
            if (days >= 30) {
                const months = Math.floor(days / 30);
                return months + ' month' + (months > 1 ? 's' : '');
            }
            return days + ' day' + (days !== 1 ? 's' : '');
        }
    }

    // Pick the program the donation covers the most of (highest % of total)
    const best = programs.reduce((prev, curr) => {
        const prevPct = Math.min(amount / prev.total, 1);
        const currPct = Math.min(amount / curr.total, 1);
        return currPct > prevPct ? curr : prev;
    });

    const pct = Math.min(amount / best.total, 1);
    const fullyFunded = pct >= 1;

    let itemRows = '';
    best.items.forEach(item => {
        const itemPct = Math.min(amount / item.cost, 1);
        const time = timeLabel(itemPct, item.unit);
        const sentence = itemPct >= 1 ? `Fully covers ${item.name}` : `Covers ${time} of ${item.name}`;

        itemRows += `
            <div style="display:flex; align-items:flex-start; gap:8px;
                        padding:5px 0; border-top:1px solid #e5efe5; font-size:0.82rem;">
                <i class="fas fa-check-circle" style="color:var(--main-color); margin-top:2px; flex-shrink:0;"></i>
                <span style="color:#374151;">${sentence}</span>
            </div>`;
    });

    const html = `
        <div style="font-size:0.9rem; font-weight:600; color:var(--main-color); margin-bottom:0.75rem;">
            Here is what your <strong>${Math.round(amount).toLocaleString()} ETB</strong> provides:
        </div>
        <div style="border:1px solid ${fullyFunded ? 'var(--main-color)' : '#d1fae5'};
                    border-radius:10px; padding:0.75rem 1rem;
                    background:${fullyFunded ? '#f0fdf4' : '#fff'};">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                <span style="font-size:0.85rem; font-weight:700; color:var(--main-color);">${best.name}</span>
                ${fullyFunded
                    ? `<span style="font-size:0.75rem; background:var(--main-color); color:#fff;
                                   padding:2px 8px; border-radius:20px;">✓ Fully funded</span>`
                    : ''
                }
            </div>
            ${itemRows}
        </div>`;

    impactText.innerHTML = html;
    preview.classList.add('visible');
}

document.addEventListener('DOMContentLoaded', () => {
    const donationForm = document.getElementById('donationForm');
    if (donationForm) {
        donationForm.addEventListener('submit', function (event) {
            const email = document.querySelector('input[name="email"]').value;
            const phone = document.querySelector('input[name="phone_number"]').value;
            const amount = parseFloat(document.querySelector('input[name="amount"]').value);

            if (!email.includes('@') || !email.includes('.')) {
                event.preventDefault();
                alert('Please enter a valid email address.');
                return;
            }

            if (phone && ((!phone.startsWith('09') && !phone.startsWith('07')) || phone.length !== 10)) {
                event.preventDefault();
                alert('Phone number must be 10 digits starting with 09 or 07.');
                return;
            }

            if (!amount || amount < 50) {
                event.preventDefault();
                alert('Minimum donation amount is 50 ETB.');
                return;
            }

            const loadingOverlay = document.getElementById('loadingOverlay');
            if (loadingOverlay) {
                loadingOverlay.classList.add('active');
            }
        });
    }

    const customAmountInput = document.getElementById('customAmount');
    if (customAmountInput) {
        customAmountInput.addEventListener('input', function () {
            updateImpactPreview(this.value);
        });
    }
});
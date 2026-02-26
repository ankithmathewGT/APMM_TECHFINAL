// =============================================================================
// 7c. ADA Packs Interactive
// Single Responsibility: Only handles ADA Packs industry filtering
// =============================================================================

(function() {
    const adaData = {
        banking: {
            proc: 'Analytical Review', cat: 'Anomaly Detection', phase: 'Planning',
            pack1: { title: 'Journal Entry Testing', desc: 'Automated high-risk identification logic for general ledger analysis.', ver: 'v2.4.0' },
            pack2: { title: 'Revenue Analysis', desc: 'Month-over-month flux and regression modeling for revenue streams.', ver: 'v1.1.2' }
        },
        manufacturing: {
            proc: 'Substantive Testing', cat: 'Trend Analysis', phase: 'Execution',
            pack1: { title: 'Inventory Valuation', desc: 'FIFO/LIFO cost-flow anomaly detection across warehouse locations.', ver: 'v3.0.1' },
            pack2: { title: 'COGS Benchmarking', desc: 'Standard cost vs actual variance analysis with threshold alerts.', ver: 'v1.8.0' }
        },
        retail: {
            proc: 'Controls Testing', cat: 'Pattern Recognition', phase: 'Planning',
            pack1: { title: 'POS Transaction Scan', desc: 'High-volume point-of-sale anomaly flagging with refund pattern analysis.', ver: 'v2.1.0' },
            pack2: { title: 'Shrinkage Analytics', desc: 'Inventory shrinkage detection using multi-location comparison models.', ver: 'v1.3.5' }
        },
        healthcare: {
            proc: 'Compliance Review', cat: 'Outlier Detection', phase: 'Completion',
            pack1: { title: 'Claims Integrity', desc: 'Duplicate claim identification and billing code consistency checks.', ver: 'v2.7.0' },
            pack2: { title: 'Revenue Cycle', desc: 'Charge capture completeness and contractual adjustment analysis.', ver: 'v1.5.2' }
        }
    };

    let adaTriggered = false;
    const adaSlide = document.getElementById('ada-slide');

    function animateAdaIn() {
        const rows = adaSlide.querySelectorAll('.ada-filter-row');
        const results = adaSlide.querySelectorAll('.ada-result-card');
        rows.forEach((row, i) => {
            row.style.transitionDelay = (i * 100) + 'ms';
            row.classList.add('ada-visible');
        });
        results.forEach((res, i) => {
            res.style.transitionDelay = (300 + i * 120) + 'ms';
            res.classList.add('ada-visible');
        });
    }

    function updateAdaContent(industry) {
        const d = adaData[industry];
        if (!d) return;

        const rows = adaSlide.querySelectorAll('.ada-filter-row');
        const results = adaSlide.querySelectorAll('.ada-result-card');

        rows.forEach(row => { row.classList.remove('ada-visible'); row.style.transitionDelay = '0ms'; });
        results.forEach(res => { res.classList.remove('ada-visible'); res.style.transitionDelay = '0ms'; });

        setTimeout(() => {
            document.getElementById('ada-proc-type').textContent = d.proc;
            document.getElementById('ada-analytics-cat').textContent = d.cat;
            document.getElementById('ada-eng-phase').textContent = d.phase;
            document.getElementById('ada-pack1-title').textContent = d.pack1.title;
            document.getElementById('ada-pack1-desc').textContent = d.pack1.desc;
            document.getElementById('ada-pack1-ver').textContent = d.pack1.ver;
            document.getElementById('ada-pack2-title').textContent = d.pack2.title;
            document.getElementById('ada-pack2-desc').textContent = d.pack2.desc;
            document.getElementById('ada-pack2-ver').textContent = d.pack2.ver;

            rows.forEach((row, i) => { row.style.transitionDelay = (i * 100) + 'ms'; row.classList.add('ada-visible'); });
            results.forEach((res, i) => { res.style.transitionDelay = (300 + i * 120) + 'ms'; res.classList.add('ada-visible'); });
        }, 350);
    }

    const pills = document.querySelectorAll('#ada-pills .ada-pill');
    pills.forEach(pill => {
        pill.addEventListener('click', () => {
            pills.forEach(p => p.classList.remove('ada-active'));
            pill.classList.add('ada-active');
            updateAdaContent(pill.dataset.industry);
        });
    });

    const adaObserver = new MutationObserver(() => {
        if (adaSlide && adaSlide.classList.contains('active')) {
            if (!adaTriggered) {
                adaTriggered = true;
                setTimeout(animateAdaIn, 300);
            }
        } else {
            adaTriggered = false;
            adaSlide.querySelectorAll('.ada-filter-row').forEach(r => r.classList.remove('ada-visible'));
            adaSlide.querySelectorAll('.ada-result-card').forEach(r => r.classList.remove('ada-visible'));
        }
    });
    document.querySelectorAll('.slide').forEach(s => adaObserver.observe(s, { attributes: true, attributeFilter: ['class'] }));
})();

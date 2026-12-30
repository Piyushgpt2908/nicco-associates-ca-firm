/* ==========================================================================
   Nicco & Associates — Interactive Financial & Tax Calculators (FY 2025-26)
   ========================================================================== */

(function (global) {
  const CAApp = (global.CAApp = global.CAApp || {});

  const fmt = (n) => '₹' + Math.round(n).toLocaleString('en-IN');

  CAApp.initCalculators = function () {
    const taxIncomeEl = document.getElementById('taxIncome');
    if (!taxIncomeEl) return;

    // 1. Old vs New Tax Regime
    function calcRegime() {
      const inc = Math.max(0, Number(taxIncomeEl.value) || 0);
      const ded = Math.max(0, Number(document.getElementById('taxDeductions').value) || 0);

      const oldTaxable = Math.max(0, inc - 50000 - ded);
      let oldSlab = 0;
      if (oldTaxable > 1000000) oldSlab = 112500 + (oldTaxable - 1000000) * 0.30;
      else if (oldTaxable > 500000) oldSlab = 12500 + (oldTaxable - 500000) * 0.20;
      else if (oldTaxable > 250000) oldSlab = (oldTaxable - 250000) * 0.05;
      if (oldTaxable <= 500000) oldSlab = 0;
      const oldTotal = oldSlab * 1.04;

      const newTaxable = Math.max(0, inc - 75000);
      let newSlab = 0;
      if (newTaxable > 2400000) newSlab = 300000 + (newTaxable - 2400000) * 0.30;
      else if (newTaxable > 2000000) newSlab = 200000 + (newTaxable - 2000000) * 0.25;
      else if (newTaxable > 1600000) newSlab = 120000 + (newTaxable - 1600000) * 0.20;
      else if (newTaxable > 1200000) newSlab = 60000 + (newTaxable - 1200000) * 0.15;
      else if (newTaxable > 800000) newSlab = 20000 + (newTaxable - 800000) * 0.10;
      else if (newTaxable > 400000) newSlab = (newTaxable - 400000) * 0.05;
      if (newTaxable <= 1200000) newSlab = 0;
      const newTotal = newSlab * 1.04;

      document.getElementById('oldTaxable').textContent = fmt(oldTaxable);
      document.getElementById('oldTaxTotal').textContent = fmt(oldTotal);
      document.getElementById('oldEffective').textContent =
        (inc ? ((oldTotal / inc) * 100).toFixed(1) : '0.0') + '% eff.';

      document.getElementById('newTaxable').textContent = fmt(newTaxable);
      document.getElementById('newTaxTotal').textContent = fmt(newTotal);
      document.getElementById('newEffective').textContent =
        (inc ? ((newTotal / inc) * 100).toFixed(1) : '0.0') + '% eff.';

      const diff = Math.abs(oldTotal - newTotal);
      const oldWins = oldTotal < newTotal;
      document.getElementById('oldBadge').classList.toggle('hidden', !oldWins);
      document.getElementById('newBadge').classList.toggle('hidden', oldWins);

      const oldCard = document.getElementById('oldRegimeCard');
      const newCard = document.getElementById('newRegimeCard');
      oldCard.className = oldWins
        ? 'bg-light-surface-container-lowest rounded-md p-6 border-2 border-light-secondary flex flex-col justify-between gap-5 transition-all duration-300'
        : 'bg-light-surface-container-lowest rounded-md p-6 border border-light-outline-variant flex flex-col justify-between gap-5 transition-all duration-300';
      newCard.className = !oldWins
        ? 'bg-light-surface-container-lowest rounded-md p-6 border-2 border-light-secondary flex flex-col justify-between gap-5 transition-all duration-300'
        : 'bg-light-surface-container-lowest rounded-md p-6 border border-light-outline-variant flex flex-col justify-between gap-5 transition-all duration-300';

      document.getElementById('regimeSavingsText').textContent = oldWins
        ? `You save ${fmt(diff)} with the Old Regime`
        : `You save ${fmt(diff)} with the New Regime`;
    }
    ['taxIncome', 'taxDeductions'].forEach((id) =>
      document.getElementById(id).addEventListener('input', calcRegime)
    );

    // 2. GST Split
    function calcGst() {
      const amt = Math.max(0, Number(document.getElementById('gstAmount').value) || 0);
      const rate = Number(document.getElementById('gstRate').value);
      const mode = document.getElementById('gstMode').value;
      const supply = document.getElementById('gstSupply').value;

      let base = amt,
        tax = 0,
        total = amt;
      if (mode === 'exclusive') {
        tax = amt * (rate / 100);
        total = amt + tax;
      } else {
        base = amt / (1 + rate / 100);
        tax = amt - base;
        total = amt;
      }

      document.getElementById('gstBaseOut').textContent = fmt(base);
      document.getElementById('gstTaxLabel').textContent = `Total GST (${rate}%)`;
      document.getElementById('gstTaxOut').textContent = fmt(tax);
      document.getElementById('gstTotalOut').textContent = fmt(total);

      const basePct = total > 0 ? (base / total) * 100 : 100;
      const taxPct = 100 - basePct;
      document.getElementById('gstBaseBar').style.width = basePct.toFixed(1) + '%';

      if (supply === 'intra') {
        const half = tax / 2;
        document.getElementById('gstSplitText').textContent =
          `CGST (${rate / 2}%): ${fmt(half)} • SGST (${rate / 2}%): ${fmt(half)}`;
        document.getElementById('gstCgstBar').style.width = (taxPct / 2).toFixed(1) + '%';
        document.getElementById('gstSgstBar').style.width = (taxPct / 2).toFixed(1) + '%';
        document.getElementById('gstLegend1').innerHTML =
          '<span class="w-3 h-3 rounded-sm bg-light-secondary inline-block"></span> CGST';
        document.getElementById('gstLegend2').classList.remove('hidden');
      } else {
        document.getElementById('gstSplitText').textContent = `IGST (${rate}%): ${fmt(tax)}`;
        document.getElementById('gstCgstBar').style.width = taxPct.toFixed(1) + '%';
        document.getElementById('gstSgstBar').style.width = '0%';
        document.getElementById('gstLegend1').innerHTML =
          '<span class="w-3 h-3 rounded-sm bg-light-secondary inline-block"></span> IGST';
        document.getElementById('gstLegend2').classList.add('hidden');
      }
    }
    ['gstAmount', 'gstRate', 'gstMode', 'gstSupply'].forEach((id) =>
      document.getElementById(id).addEventListener('input', calcGst)
    );

    // 3. Loan EMI
    function calcEmi() {
      const P = Number(document.getElementById('emiAmount').value);
      const r = Number(document.getElementById('emiRate').value) / 12 / 100;
      const n = Number(document.getElementById('emiTenure').value) * 12;

      document.getElementById('emiAmountVal').textContent = fmt(P);
      document.getElementById('emiRateVal').textContent =
        Number(document.getElementById('emiRate').value).toFixed(2) + '%';
      document.getElementById('emiTenureVal').textContent = n / 12 + ' Years';

      const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      const total = emi * n;
      const interest = total - P;
      const pPct = Math.round((P / total) * 100);

      document.getElementById('emiMonthlyOut').textContent = fmt(emi);
      document.getElementById('emiPrincipalOut').textContent = fmt(P);
      document.getElementById('emiInterestOut').textContent = fmt(interest);
      document.getElementById('emiTotalOut').textContent = fmt(total);
      document
        .getElementById('emiPrincipalArc')
        .setAttribute('stroke-dasharray', `${pPct} ${100 - pPct}`);
    }
    ['emiAmount', 'emiRate', 'emiTenure'].forEach((id) =>
      document.getElementById(id).addEventListener('input', calcEmi)
    );

    // 4. CTC Breakdown
    function calcCtc() {
      const ctc = Math.max(0, Number(document.getElementById('ctcInput').value) || 0);
      const epfTotal = Math.min(43200, ctc * 0.048) * 2;
      const pt = 2400;
      const taxable = Math.max(0, ctc - epfTotal / 2 - 75000);
      let tax = 0;
      if (taxable > 1200000) {
        if (taxable > 2400000) tax = 300000 + (taxable - 2400000) * 0.30;
        else if (taxable > 2000000) tax = 200000 + (taxable - 2000000) * 0.25;
        else if (taxable > 1600000) tax = 120000 + (taxable - 1600000) * 0.20;
        else tax = 60000 + (taxable - 1200000) * 0.15;
        tax *= 1.04;
      }
      const netAnnual = Math.max(0, ctc - epfTotal - pt - tax);
      document.getElementById('ctcMonthlyOut').textContent = fmt(netAnnual / 12);
      document.getElementById('ctcAnnualOut').textContent = `${fmt(netAnnual)} / year net`;
      document.getElementById('ctcGrossOut').textContent = fmt(ctc - epfTotal / 2);
      document.getElementById('ctcDedOut').textContent = fmt(epfTotal + pt);
      document.getElementById('ctcTaxOut').textContent = fmt(tax);

      if (ctc > 0) {
        const netPct = (netAnnual / ctc) * 100;
        const taxPct = ((tax + pt) / ctc) * 100;
        const pfPct = Math.max(0, 100 - netPct - taxPct);
        document.getElementById('ctcNetBar').style.width = netPct.toFixed(1) + '%';
        document.getElementById('ctcTaxBar').style.width = taxPct.toFixed(1) + '%';
        document.getElementById('ctcPfBar').style.width = pfPct.toFixed(1) + '%';
      }
    }
    document.getElementById('ctcInput').addEventListener('input', calcCtc);

    // 5. Capital Gains
    function calcCg() {
      const asset = document.getElementById('cgAsset').value;
      const term = document.getElementById('cgTerm').value;
      const buy = Number(document.getElementById('cgBuy').value) || 0;
      const sell = Number(document.getElementById('cgSell').value) || 0;
      const gain = Math.max(0, sell - buy);

      const exemption = asset === 'equity' && term === 'ltcg' ? 125000 : 0;
      const taxable = Math.max(0, gain - exemption);
      const rate = asset === 'equity' && term === 'stcg' ? 0.20 : 0.125;
      const tax = taxable * rate * 1.04;

      document.getElementById('cgGainOut').textContent = fmt(gain);
      document.getElementById('cgTaxableOut').textContent = fmt(taxable);
      document.getElementById('cgTaxOut').textContent = fmt(tax);
      document.getElementById('advQ1').textContent = fmt(tax * 0.15);
      document.getElementById('advQ2').textContent = fmt(tax * 0.45);
      document.getElementById('advQ3').textContent = fmt(tax * 0.75);
      document.getElementById('advQ4').textContent = fmt(tax);
    }
    ['cgAsset', 'cgTerm', 'cgBuy', 'cgSell'].forEach((id) =>
      document.getElementById(id).addEventListener('input', calcCg)
    );

    calcRegime();
    calcGst();
    calcEmi();
    calcCtc();
    calcCg();
  };
})(window);

import { Component } from '@angular/core';

@Component({
  selector: 'app-support',
  standalone: true,
  template: `
<section>
  <h1 class="text-3xl font-serif font-bold">Support Center</h1>
  <p class="mt-2 text-slate-600">Find help articles or contact our support team for assistance.</p>

  <div class="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
    <div class="p-4 bg-white rounded-md shadow">
      <h3 class="font-semibold">Account</h3>
      <p class="text-sm text-slate-500 mt-1">Help with account setup, login, and verification.</p>
    </div>
    <div class="p-4 bg-white rounded-md shadow">
      <h3 class="font-semibold">Funding</h3>
      <p class="text-sm text-slate-500 mt-1">Deposits, withdrawals, and funding methods.</p>
    </div>
    <div class="p-4 bg-white rounded-md shadow">
      <h3 class="font-semibold">Investing</h3>
      <p class="text-sm text-slate-500 mt-1">Questions about portfolios, allocation, and execution.</p>
    </div>
  </div>
</section>
  `
})
export class SupportPage {}

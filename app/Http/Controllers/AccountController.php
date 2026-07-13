<?php

namespace App\Http\Controllers;

use App\Models\Account;
use App\Services\PaystackService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AccountController extends Controller
{
    public function getBanks(PaystackService $paystack)
    {
        $banks = $paystack->listBanks();
        return response()->json($banks);
    }

    public function verifyAccount(Request $request, PaystackService $paystack)
    {
        $request->validate([
            'account_number' => 'required|string|size:10',
            'bank_code'      => 'required|string',
        ]);

        try {
            $data = $paystack->verifyAccountNumber($request->account_number, $request->bank_code);
            return response()->json(['account_name' => $data['account_name']]);
        } catch (\Throwable $e) {
            return response()->json(['message' => $e->getMessage()], 422);
        }
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'account_number' => 'required|string|size:10',
            'account_name'   => 'required|string|max:255',
            'bank_name'      => 'required|string|max:255',
            'bank_code'      => 'required|string|max:20',
        ]);

        $userId = Auth::id();

        // One active account per researcher — replace existing
        Account::where('user_id', $userId)->delete();

        Account::create([
            'user_id'        => $userId,
            'account_number' => $validated['account_number'],
            'account_name'   => $validated['account_name'],
            'bank_name'      => $validated['bank_name'],
            'bank_code'      => $validated['bank_code'],
            'account_type'   => 'savings',
            'currency'       => 'NGN',
            'status'         => 'active',
        ]);

        return back()->with('success', 'Bank account saved successfully.');
    }

    public function destroy(string $id)
    {
        $account = Account::where('user_id', Auth::id())->findOrFail($id);
        $account->delete();

        return back()->with('success', 'Bank account removed.');
    }
}

import 'package:cloud_firestore/cloud_firestore.dart';

enum UserRole {
  citizen,
  contractor,
}

enum AccountStatus {
  pending,
  approved,
  rejected,
}

enum MembershipStatus {
  none,
  plus,
}

enum ContractorApplicationStatus {
  notApplied,
  pending,
  approved,
  rejected,
}

UserRole userRoleFromValue(String? value) =>
    value == 'contractor' ? UserRole.contractor : UserRole.citizen;

AccountStatus accountStatusFromValue(String? value) {
  return switch (value) {
    'approved' => AccountStatus.approved,
    'rejected' => AccountStatus.rejected,
    _ => AccountStatus.pending,
  };
}

MembershipStatus membershipStatusFromValue(String? value) =>
    value == 'plus' ? MembershipStatus.plus : MembershipStatus.none;

ContractorApplicationStatus contractorApplicationStatusFromValue(String? value) {
  return switch (value) {
    'pending' => ContractorApplicationStatus.pending,
    'approved' => ContractorApplicationStatus.approved,
    'rejected' => ContractorApplicationStatus.rejected,
    _ => ContractorApplicationStatus.notApplied,
  };
}

class UserProfile {
  const UserProfile({
    required this.uid,
    required this.email,
    required this.displayName,
    required this.phone,
    required this.role,
    required this.accountStatus,
    required this.membershipStatus,
    required this.contractorApplicationStatus,
    required this.emailVerified,
  });

  final String uid;
  final String email;
  final String displayName;
  final String phone;
  final UserRole role;
  final AccountStatus accountStatus;
  final MembershipStatus membershipStatus;
  final ContractorApplicationStatus contractorApplicationStatus;
  final bool emailVerified;

  bool get isAccountApproved => accountStatus == AccountStatus.approved;

  bool get isApprovedContractor =>
      role == UserRole.contractor &&
      isAccountApproved &&
      contractorApplicationStatus == ContractorApplicationStatus.approved;

  bool get hasPlusAccess => isApprovedContractor && membershipStatus == MembershipStatus.plus;

  factory UserProfile.fromSnapshot(DocumentSnapshot<Map<String, dynamic>> snapshot) {
    final data = snapshot.data();
    if (data == null) {
      throw StateError('Kullanıcı profili bulunamadı.');
    }

    return UserProfile(
      uid: data['uid'] as String? ?? snapshot.id,
      email: data['email'] as String? ?? '',
      displayName: data['displayName'] as String? ?? '',
      phone: data['phone'] as String? ?? '',
      role: userRoleFromValue(data['role'] as String?),
      accountStatus: accountStatusFromValue(data['accountStatus'] as String?),
      membershipStatus: membershipStatusFromValue(data['membershipStatus'] as String?),
      contractorApplicationStatus:
          contractorApplicationStatusFromValue(data['contractorApplicationStatus'] as String?),
      emailVerified: data['emailVerified'] as bool? ?? false,
    );
  }
}

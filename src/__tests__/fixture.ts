import type { MockData, Team, User } from "@/types";

function player(builderId: string, name: string, teamId: string | null): User {
  return { builderId, name, teamId, role: "NAVIGATOR", email: builderId + "@example.test",
    phone: "", password: "", avatar: "", bio: "", openId: "test-" + builderId,
    abnormalMark: null, presenceStatus: "在场", consentStatus: null };
}

function team(teamId: string, captainId: string): Team {
  return { teamId, name: teamId, slogan: "", captainId, memberIds: [captainId], pendingInvites: [],
    status: "头脑风暴中", abnormalMark: null, workshop: null };
}

export function newFixture(): MockData {
  return {
    users: [player("111", "选手甲", "T-001"), player("222", "选手乙", null),
      player("333", "选手丙", null), player("444", "选手丁", "T-002")],
    teams: [team("T-001", "111"), team("T-002", "444")],
    consentRecords: [],
    system: { marqueeNotice: "测试公告", endTime: "2030-01-01T00:00:00Z", forceDisbandTrigger: null },
  };
}
